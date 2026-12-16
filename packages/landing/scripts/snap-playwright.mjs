// snap-playwright.mjs — batch screenshot capture via Playwright/Chromium.
// Reads a jobs JSON document from stdin:
//   { outDir, settle, timeoutMs,
//     viewports: {label: [w, h]},
//     jobs: [{slug, url, file?, type?, viewports?}] }
// Writes <outDir>/<slug>/<label>.png at 2x device scale — or <outDir>/<slug>/<file>
// when a job sets `file` (e.g. downloads.jpg) — restricted to `viewports` labels
// when given. Jobs returning HTTP >= 400 are skipped. Prints `ok`/`skip`/`FAIL`
// lines compatible with snap-playwright.py and a final `FAILURES <n>` line.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const readStdin = async () => {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
};

const spec = JSON.parse(await readStdin());
const browser = await chromium.launch();
let failures = 0;

// Force the light theme on every capture so screenshots are consistent
// regardless of any persisted user theme preference.
const SET_LIGHT_THEME = () => {
  document.documentElement.dataset.theme = 'hieudoanm';
};

for (const [label, [width, height]] of Object.entries(spec.viewports)) {
  for (const job of spec.jobs) {
    if (job.viewports && !job.viewports.includes(label)) continue;
    const outDir = join(spec.outDir, job.slug);
    mkdirSync(outDir, { recursive: true });
    const file = join(outDir, job.file ?? `${label}.png`);

    // Fresh context per job clears cache/cookies/storage between captures.
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 2,
      storageState: { cookies: [], origins: [] },
    });
    const page = await context.newPage();
    try {
      const resp = await page.goto(job.url, {
        waitUntil: 'load',
        timeout: spec.timeoutMs,
      });
      if (resp && resp.status() >= 400) {
        console.log(`  skip ${job.url} (HTTP ${resp.status()})`);
        await context.close();
        continue;
      }
      await page
        .waitForLoadState('networkidle', { timeout: 5000 })
        .catch(() => {});
      await page.evaluate(SET_LIGHT_THEME).catch(() => {});
      if (spec.settle) await page.waitForTimeout(spec.settle);
      await page.screenshot({ path: file, type: job.type });
      console.log(`  ok ${file}`);
    } catch (err) {
      failures += 1;
      console.log(`  FAIL ${job.url}: ${err.message.split('\n')[0]}`);
    } finally {
      await page.close();
      await context.close();
    }
  }
}

await browser.close();
console.log(`FAILURES ${failures}`);
process.exit(failures ? 1 : 0);
