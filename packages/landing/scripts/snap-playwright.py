#!/usr/bin/env python3
"""snap — capture website screenshots with Firefox via geckodriver.

Python port of hieudoanm/crates/snap (Rust + thirtyfour). Talks to
geckodriver's W3C WebDriver REST API with stdlib only — no Selenium.

Usage:
    python3 scripts/snap-playwright.py https://example.com -o shot.png
    python3 scripts/snap-playwright.py --projects          # all portfolio sites -> public/projects/
                                                          #   public/projects/{slug}/{desktop,mobile}.png
    python3 scripts/snap-playwright.py --downloads         # each project's /downloads page ->
                                                          #   public/projects/{slug}/downloads.jpg
    python3 scripts/snap-playwright.py --projects --slug obrian   # one project only
"""

from __future__ import annotations

import argparse
import atexit
import csv
import base64
import json
import os
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

PACKAGE_DIR = Path(__file__).resolve().parent.parent
PROJECTS_CSV = PACKAGE_DIR / "public/projects/projects.csv"
PROJECTS_OUT = PACKAGE_DIR / "public/projects"
SNAP_PLAYWRIGHT = Path(__file__).resolve().parent / "snap-playwright.mjs"

GECKODRIVER_URL = os.environ.get("GECKODRIVER_URL", "http://127.0.0.1:9515")

# --projects/--downloads capture each target at both aspect ratios into
# public/projects/{slug}/{desktop,mobile}.png; --downloads adds a single
# desktop-viewport JPEG of {url}/downloads as downloads.jpg
PROJECT_VIEWPORTS = {
    "desktop": (1280, 720),
    "mobile": (405, 720),
}

FIREFOX_CANDIDATES = [
    "/Applications/Firefox Developer Edition.app/Contents/MacOS/firefox",
    "/Applications/Firefox.app/Contents/MacOS/firefox",
]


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


class Session:
    """Minimal W3C WebDriver session over geckodriver's REST API."""

    def __init__(self, base: str, session_id: str):
        self.base = f"{base}/session/{session_id}"

    @classmethod
    def create(cls, geckodriver: str, width: int, height: int,
               firefox_binary: str | None) -> "Session":
        options: dict = {
            "args": ["-headless", "-private", f"-width={width}", f"-height={height}"],
        }
        if firefox_binary:
            options["binary"] = firefox_binary
        payload = {
            "capabilities": {
                "alwaysMatch": {
                    "browserName": "firefox",
                    "moz:firefoxOptions": options,
                }
            }
        }
        resp = webdriver_request("POST", f"{geckodriver}/session", payload)
        value = resp.get("value", {})
        session_id = value.get("sessionId") if isinstance(value, dict) else None
        if not session_id:
            raise WebDriverError(f"no sessionId in response: {resp}")
        return cls(geckodriver, session_id)

    def _req(self, method: str, path: str, payload: dict | None = None):
        return webdriver_request(method, f"{self.base}{path}", payload)

    def execute(self, script: str, args: list | None = None):
        resp = self._req(
            "POST", "/execute/sync", {"script": script, "args": args or []}
        )
        return resp.get("value")

    def navigate(self, url: str) -> None:
        self._req("POST", "/url", {"url": url})

    def window_rect(self, x: int, y: int, w: int, h: int) -> None:
        self._req("POST", "/window/rect", {"x": x, "y": y, "width": w, "height": h})

    def screenshot(self, path: Path) -> None:
        resp = self._req("GET", "/screenshot")
        data = resp.get("value")
        if not isinstance(data, str):
            raise WebDriverError(f"unexpected screenshot response: {resp}")
        path.write_bytes(base64.b64decode(data))

    def quit(self) -> None:
        try:
            self._req("DELETE", "")
        except WebDriverError:
            pass


def webdriver_request(method: str, url: str, payload: dict | None = None):
    body = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(url, data=body, method=method)
    if body is not None:
        req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            raw = resp.read()
    except urllib.error.HTTPError as e:
        detail = e.read().decode(errors="replace")[:500]
        raise WebDriverError(f"{method} {url} -> HTTP {e.code}: {detail}") from e
    except urllib.error.URLError as e:
        raise WebDriverError(f"{method} {url} -> {e.reason}") from e
    if not raw:
        return {}
    try:
        data = json.loads(raw)
    except json.JSONDecodeError as e:
        raise WebDriverError(f"non-JSON response from {url}: {raw[:200]!r}") from e
    if isinstance(data, dict) and data.get("value") is not None:
        err = data["value"].get("error") if isinstance(data["value"], dict) else None
        if err:
            msg = data["value"].get("message", "")
            raise WebDriverError(f"WebDriver error {err}: {msg}")
    return data


def wait_ready(session: Session, timeout: float) -> None:
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            ready = session.execute("return document.readyState")
        except WebDriverError:
            ready = None
        if ready == "complete":
            return
        time.sleep(0.2)


def fit_viewport(session: Session, width: int, height: int) -> None:
    """Grow the outer window until window.inner* matches the viewport."""
    for _ in range(3):
        inner = session.execute("return [window.innerWidth, window.innerHeight]")
        if inner == [width, height]:
            return
        iw, ih = inner if isinstance(inner, list) and len(inner) == 2 else (0, 0)
        session.window_rect(0, 0, width + (width - iw), height + (height - ih))


def navigate(session: Session, url: str, timeout: float, settle_ms: int) -> None:
    print(f"  -> {url}", flush=True)
    session.navigate(url)
    wait_ready(session, timeout)
    # Force the light theme so captures are consistent regardless of any
    # persisted user theme preference.
    session.execute("document.documentElement.dataset.theme = 'hieudoanm';")
    if settle_ms:
        time.sleep(settle_ms / 1000)


def capture(session: Session, output: Path, width: int, height: int,
            full_page: bool) -> None:
    if full_page:
        session.window_rect(0, 0, width, height)
        time.sleep(0.3)
        page_height = session.execute(
            "return Math.max("
            "document.documentElement ? document.documentElement.scrollHeight : 0,"
            "document.body ? document.body.scrollHeight : 0)"
        )
        page_height = int(page_height or height)
        print(f"     full page height: {page_height}px", flush=True)
        if page_height > height:
            session.window_rect(0, 0, width, page_height)
            time.sleep(0.5)
    session.screenshot(output)


def parse_projects() -> list[tuple[str, str]]:
    """Extract (slug, url) pairs from projects.csv, sorted alphabetically by slug."""
    with PROJECTS_CSV.open(newline="") as f:
        pairs = [(row["slug"], row["url"]) for row in csv.DictReader(f)]
    return sorted(pairs, key=lambda item: item[0])


def project_jobs(include_home: bool, include_downloads: bool) -> list[dict]:
    """Playwright job specs for project home pages and/or /downloads captures."""
    jobs = []
    for slug, url in parse_projects():
        if include_home:
            jobs.append({"slug": slug, "url": url})
        if include_downloads:
            jobs.append(
                {
                    "slug": slug,
                    "url": url.rstrip("/") + "/downloads",
                    "file": "downloads.jpg",
                    "type": "jpeg",
                    "viewports": ["desktop"],
                }
            )
    return jobs


def download_targets() -> list[tuple[str, str]]:
    """(slug, url) pairs for each project's /downloads page (gecko path)."""
    return [
        (slug, url.rstrip("/") + "/downloads")
        for slug, url in parse_projects()
    ]


def playwright_available() -> bool:
    """True when node + @playwright/test + a chromium build are usable."""
    return (
        shutil.which("node") is not None
        and (PACKAGE_DIR / "node_modules/@playwright/test").exists()
    )


def run_playwright(jobs: list[dict], out_dir: Path,
                   settle_ms: int, timeout_s: float) -> int:
    """Batch-capture via scripts/snap-playwright.mjs; returns failure count."""
    spec = {
        "outDir": str(out_dir),
        "settle": settle_ms,
        "timeoutMs": int(timeout_s * 1000),
        "viewports": {k: list(v) for k, v in PROJECT_VIEWPORTS.items()},
        "jobs": jobs,
    }
    proc = subprocess.Popen(
        ["node", str(SNAP_PLAYWRIGHT)],
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        cwd=PACKAGE_DIR,
    )
    assert proc.stdin and proc.stdout
    proc.stdin.write(json.dumps(spec))
    proc.stdin.close()
    failures = 0
    for line in proc.stdout:
        print(line, end="", flush=True)
        if line.startswith("  FAIL"):
            failures += 1
    proc.wait()
    return failures


def capture_gecko(targets: list[tuple[str, str]], out_root: Path,
                  args: argparse.Namespace, binary: str) -> int:
    """Batch-capture via geckodriver sessions, one per viewport."""
    failures = 0
    for label, (width, height) in PROJECT_VIEWPORTS.items():
        session: Session | None = None
        try:
            session = Session.create(args.geckodriver, width, height, binary)
            fit_viewport(session, width, height)
            for name, url in targets:
                out_dir = out_root / name
                out_dir.mkdir(parents=True, exist_ok=True)
                output = out_dir / f"{label}.png"
                try:
                    navigate(session, url, args.timeout, args.settle)
                    capture(session, output, width, height, args.full_page)
                    print(f"  ok {output}", flush=True)
                except (WebDriverError, OSError) as e:
                    failures += 1
                    print(f"  FAIL {url}: {e}", file=sys.stderr, flush=True)
        finally:
            if session:
                session.quit()
    return failures


def capture_gecko_downloads(targets: list[tuple[str, str]],
                            args: argparse.Namespace, binary: str) -> int:
    """Gecko path for --downloads: one desktop-viewport PNG per project."""
    failures = 0
    width, height = PROJECT_VIEWPORTS["desktop"]
    session: Session | None = None
    try:
        session = Session.create(args.geckodriver, width, height, binary)
        fit_viewport(session, width, height)
        for name, url in targets:
            out_dir = PROJECTS_OUT / name
            out_dir.mkdir(parents=True, exist_ok=True)
            output = out_dir / "downloads.png"
            try:
                navigate(session, url, args.timeout, args.settle)
                capture(session, output, width, height, args.full_page)
                print(f"  ok {output}", flush=True)
            except (WebDriverError, OSError) as e:
                failures += 1
                print(f"  FAIL {url}: {e}", file=sys.stderr, flush=True)
    finally:
        if session:
            session.quit()
    return failures


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Capture website screenshots with headless Firefox (geckodriver)."
    )
    parser.add_argument("url", nargs="?", help="URL of the website to capture")
    parser.add_argument("-o", "--output", help="Output PNG path")
    parser.add_argument("--width", type=int, default=1280)
    parser.add_argument("--height", type=int, default=640)
    parser.add_argument("--timeout", type=float, default=30,
                        help="Max seconds to wait for page load")
    parser.add_argument("--settle", type=int, default=3000,
                        help="Extra delay in ms after page load")
    parser.add_argument("--full-page", action="store_true",
                        help="Capture the full scrollable page height")
    parser.add_argument("--projects", action="store_true",
                        help="Capture every portfolio project site into public/projects/")
    parser.add_argument("--slug", action="append", default=[], metavar="SLUG",
                        help="With --projects/--downloads, capture only this project slug "
                             "(repeatable)")
    parser.add_argument("--downloads", action="store_true",
                        help="Also capture each project's /downloads page as "
                             "public/projects/{slug}/downloads.jpg (jpeg via playwright, "
                             "png via geckodriver)")
    parser.add_argument("--engine", choices=["auto", "gecko", "playwright"],
                        default="auto",
                        help="Capture engine for --projects/--downloads (default: auto = playwright "
                             "when available — it honours narrow viewports Firefox can't)")
    parser.add_argument("--geckodriver", default=GECKODRIVER_URL,
                        help="geckodriver address (env: GECKODRIVER_URL)")
    parser.add_argument("--firefox-binary",
                        help="Firefox binary (env: FIREFOX_BINARY)")
    args = parser.parse_args()

    if not args.url and not args.projects and not args.downloads:
        parser.error("a URL is required (or use --projects / --downloads)")

    # --projects/--downloads prefer Playwright/Chromium: geckodriver cannot
    # size a Firefox window below ~500px, so the mobile viewport needs it —
    # and only playwright can emit the downloads.jpg captures.
    batch = args.projects or args.downloads
    use_playwright = (
        batch
        and args.engine != "gecko"
        and (args.engine == "playwright" or playwright_available())
    )
    if args.engine == "playwright" and batch and not playwright_available():
        print("error: --engine playwright needs node + @playwright/test "
              "in packages/landing", file=sys.stderr)
        return 1

    if batch and use_playwright:
        jobs = project_jobs(args.projects, args.downloads)
        if args.slug:
            wanted = set(args.slug)
            jobs = [j for j in jobs if j["slug"] in wanted]
        PROJECTS_OUT.mkdir(parents=True, exist_ok=True)
        print(f"capturing {len({j['slug'] for j in jobs})} projects"
              f"{' + /downloads' if args.downloads else ''} -> {PROJECTS_OUT} "
              "(playwright)", flush=True)
        failures = run_playwright(jobs, PROJECTS_OUT, args.settle, args.timeout)
        if failures:
            print(f"{failures} capture(s) failed", file=sys.stderr)
            return 1
        return 0

    binary = find_firefox(args.firefox_binary)
    if not binary:
        print("error: Firefox not found — pass --firefox-binary or set FIREFOX_BINARY",
              file=sys.stderr)
        return 1

    try:
        ensure_geckodriver(args.geckodriver)
    except WebDriverError as e:
        print(f"error: {e}", file=sys.stderr)
        return 1

    stamp = int(time.time())
    default_out = Path.cwd() / f"snap-{stamp}.png"

    failures = 0

    if batch:
        PROJECTS_OUT.mkdir(parents=True, exist_ok=True)
        wanted = set(args.slug) if args.slug else None
        if args.projects:
            targets = [t for t in parse_projects() if not wanted or t[0] in wanted]
            print(f"capturing {len(targets)} projects -> {PROJECTS_OUT} "
                  "(geckodriver)", flush=True)
            failures += capture_gecko(targets, PROJECTS_OUT, args, binary)
        if args.downloads:
            targets = [t for t in download_targets() if not wanted or t[0] in wanted]
            print(f"capturing {len(targets)} project /downloads pages -> "
                  f"{PROJECTS_OUT} (geckodriver, downloads.png)", flush=True)
            failures += capture_gecko_downloads(targets, args, binary)
    else:
        output = Path(args.output) if args.output else default_out
        session = Session.create(args.geckodriver, args.width, args.height, binary)
        try:
            fit_viewport(session, args.width, args.height)
            navigate(session, args.url or "", args.timeout, args.settle)
            capture(session, output, args.width, args.height, args.full_page)
            print(f"  ok {output}", flush=True)
        except (WebDriverError, OSError) as e:
            failures += 1
            print(f"  FAIL {args.url}: {e}", file=sys.stderr, flush=True)
        finally:
            session.quit()

    if failures:
        print(f"{failures} capture(s) failed", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
