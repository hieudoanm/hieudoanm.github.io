#!/usr/bin/env python3
"""clear-cache — wipe CacheStorage, service workers and (optionally)
web storage on every deployed site, using headless Firefox via geckodriver.

GitHub Pages offers no cache-purge API; the only client-side reset is to
visit each origin and delete what the browser stored. Run this after a
deploy when a site looks stale.

By default a throwaway headless profile is used (verifies the flow only).
Pass --profile to target your real Firefox profile — quit Firefox first,
or geckodriver cannot lock it.

Usage:
    python3 scripts/clear-cache.py                       # main site only
    python3 scripts/clear-cache.py https://hieudoanm.github.io/api/
    python3 scripts/clear-cache.py --projects            # every portfolio site
    python3 scripts/clear-cache.py --projects --storage  # also clear
                                                        # localStorage/sessionStorage/IDB
    python3 scripts/clear-cache.py --profile "~/Library/Application Support/Firefox/Profiles/xxxx.default-release"
"""

from __future__ import annotations

import argparse
import atexit
import json
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

PACKAGE_DIR = Path(__file__).resolve().parent.parent
PROJECTS_DATA = PACKAGE_DIR / "src/components/routes/projects/data.ts"
MAIN_SITE = "https://hieudoanm.github.io/"

GECKODRIVER_URL = os.environ.get("GECKODRIVER_URL", "http://127.0.0.1:9515")

FIREFOX_CANDIDATES = [
    "/Applications/Firefox Developer Edition.app/Contents/MacOS/firefox",
    "/Applications/Firefox.app/Contents/MacOS/firefox",
]

CLEAR_SCRIPT = """
const done = arguments[arguments.length - 1];
const clearStorage = %(storage)s;
(async () => {
  const out = { caches: 0, workers: 0, storage: 0 };
  try {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    out.caches = keys.length;
  } catch (e) {}
  try {
    const regs = await navigator.serviceWorker.getRegistrations();
    await Promise.all(regs.map((r) => r.unregister()));
    out.workers = regs.length;
  } catch (e) {}
  if (clearStorage) {
    try {
      localStorage.clear();
      sessionStorage.clear();
      const dbs = await indexedDB.databases();
      await Promise.all((dbs || []).map((d) => new Promise((res) => {
        const req = indexedDB.deleteDatabase(d.name);
        req.onsuccess = req.onerror = req.onblocked = () => res();
      })));
      out.storage = (dbs || []).length + 2;
    } catch (e) {}
  }
  done(JSON.stringify(out));
})().catch((e) => done(JSON.stringify({ error: String(e) })));
"""


class WebDriverError(Exception):
    pass


def find_firefox(binary: str | None) -> str | None:
    if binary:
        return binary
    env = os.environ.get("FIREFOX_BINARY")
    if env:
        return env
    for candidate in FIREFOX_CANDIDATES:
        if Path(candidate).exists():
            return candidate
    return shutil.which("firefox") or shutil.which("firefox-bin")


def status_ok(url: str) -> bool:
    try:
        with urllib.request.urlopen(f"{url}/status", timeout=2) as resp:
            return resp.status == 200
    except OSError:
        return False


_geckodriver_proc: subprocess.Popen | None = None


def ensure_geckodriver(url: str) -> None:
    """Start geckodriver if nothing is listening; kill it on exit."""
    global _geckodriver_proc
    if status_ok(url):
        return
    port = urllib.parse.urlparse(url).port or 9515
    _geckodriver_proc = subprocess.Popen(
        ["geckodriver", "--port", str(port)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    def stop() -> None:
        if _geckodriver_proc and _geckodriver_proc.poll() is None:
            _geckodriver_proc.terminate()

    atexit.register(stop)

    deadline = time.time() + 15
    while time.time() < deadline:
        if status_ok(url):
            return
        if _geckodriver_proc.poll() is not None:
            raise WebDriverError("geckodriver exited before becoming ready")
        time.sleep(0.25)
    raise WebDriverError(f"geckodriver did not start at {url}")


def webdriver_request(method: str, url: str, payload: dict | None = None):
    body = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(url, data=body, method=method)
    req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return json.loads(resp.read().decode())
    except urllib.error.HTTPError as e:
        detail = e.read().decode(errors="replace")[:300]
        raise WebDriverError(f"{method} {url} -> HTTP {e.code}: {detail}") from e
    except urllib.error.URLError as e:
        raise WebDriverError(f"{method} {url} -> {e.reason}") from e


class Session:
    """Minimal W3C WebDriver session over geckodriver's REST API."""

    def __init__(self, base: str, session_id: str):
        self.base = f"{base}/session/{session_id}"

    @classmethod
    def create(cls, geckodriver: str, firefox_binary: str | None,
               profile: str | None = None) -> "Session":
        args = ["-headless"]
        if profile:
            args += ["-profile", os.path.expanduser(profile)]
        options: dict = {"args": args}
        if firefox_binary:
            options["binary"] = firefox_binary
        resp = webdriver_request(
            "POST",
            f"{geckodriver}/session",
            {"capabilities": {"alwaysMatch": {
                "browserName": "firefox",
                "moz:firefoxOptions": options,
            }}},
        )
        value = resp.get("value", {})
        session_id = value.get("sessionId") if isinstance(value, dict) else None
        if not session_id:
            raise WebDriverError(f"no sessionId in response: {resp}")
        return cls(geckodriver, session_id)

    def _req(self, method: str, path: str, payload: dict | None = None):
        return webdriver_request(method, f"{self.base}{path}", payload)

    def execute_async(self, script: str):
        resp = self._req(
            "POST", "/execute/async", {"script": script, "args": []}
        )
        return resp.get("value")

    def navigate(self, url: str) -> None:
        self._req("POST", "/url", {"url": url})

    def quit(self) -> None:
        try:
            self._req("DELETE", "")
        except WebDriverError:
            pass


def wait_ready(session: Session, timeout: float) -> None:
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            resp = session._req(
                "POST", "/execute/sync",
                {"script": "return document.readyState", "args": []},
            )
            if resp.get("value") == "complete":
                return
        except WebDriverError:
            pass
        time.sleep(0.3)
    raise WebDriverError("page load timed out")


def parse_projects() -> list[tuple[str, str]]:
    """Extract (slug, url) pairs from the projects data file."""
    text = PROJECTS_DATA.read_text()
    return re.findall(r"slug: '([^']+)'[\s\S]*?url: '([^']+)'", text)


def clear_site(session: Session, url: str, storage: bool,
               timeout: float) -> dict:
    session.navigate(url)
    wait_ready(session, timeout)
    script = CLEAR_SCRIPT % {"storage": "true" if storage else "false"}
    raw = session.execute_async(script)
    if not isinstance(raw, str):
        return {"error": f"unexpected result: {raw!r}"}
    return json.loads(raw)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Clear CacheStorage/service workers on deployed sites "
                    "via headless Firefox (geckodriver)."
    )
    parser.add_argument("urls", nargs="*",
                        help="site URLs (default: the main site)")
    parser.add_argument("--projects", action="store_true",
                        help="clear every portfolio project site")
    parser.add_argument("--storage", action="store_true",
                        help="also clear localStorage, sessionStorage and "
                             "IndexedDB (resets theme/UI preferences)")
    parser.add_argument("--profile",
                        help="Firefox profile dir to clear (default: throwaway "
                             "headless profile). Quit Firefox first.")
    parser.add_argument("--timeout", type=float, default=30,
                        help="Max seconds to wait for each page load")
    parser.add_argument("--geckodriver", default=GECKODRIVER_URL,
                        help="geckodriver address (env: GECKODRIVER_URL)")
    parser.add_argument("--firefox-binary",
                        help="Firefox binary (env: FIREFOX_BINARY)")
    args = parser.parse_args()

    targets: list[tuple[str, str]] = []
    if args.projects:
        targets = [(name, url) for name, url in parse_projects()]
    for url in args.urls:
        targets.append((urllib.parse.urlparse(url).path.strip("/") or "main",
                        url))
    if not targets:
        targets = [("main", MAIN_SITE)]

    binary = find_firefox(args.firefox_binary)
    if not binary:
        print("error: Firefox not found — pass --firefox-binary or set "
              "FIREFOX_BINARY", file=sys.stderr)
        return 1
    try:
        ensure_geckodriver(args.geckodriver)
    except WebDriverError as e:
        print(f"error: {e}", file=sys.stderr)
        return 1

    failures = 0
    session = Session.create(args.geckodriver, binary, args.profile)
    try:
        for name, url in targets:
            try:
                result = clear_site(session, url, args.storage, args.timeout)
            except (WebDriverError, OSError) as e:
                failures += 1
                print(f"  FAIL {name} {url}: {e}", file=sys.stderr, flush=True)
                continue
            if "error" in result:
                failures += 1
                print(f"  FAIL {name} {url}: {result['error']}",
                      file=sys.stderr, flush=True)
                continue
            print(f"  ok {name}: {result['caches']} cache(s), "
                  f"{result['workers']} worker(s)"
                  + (f", {result['storage']} storage item(s)"
                     if args.storage else ""), flush=True)
    finally:
        session.quit()

    if failures:
        print(f"{failures} site(s) failed", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
