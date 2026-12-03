// snap-playwright.mjs — batch screenshot capture via Playwright/Chromium.
// Reads a jobs JSON document from stdin:
//   { outDir, settle, timeoutMs, viewports: {label: [w, h]}, jobs: [{slug, url}] }
// Writes <outDir>/<slug>/<label>.png at 2x device scale. Prints `ok`/`FAIL`
// lines compatible with query-landing.py and a final `FAILURES <n>` line.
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

for (const [label, [width, height]] of Object.entries(spec.viewports)) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
  });
  for (const job of spec.jobs) {
    const outDir = join(spec.outDir, job.slug);
    mkdirSync(outDir, { recursive: true });
    const file = join(outDir, `${label}.png`);
    const page = await context.newPage();
    try {
      await page.goto(job.url, {
        waitUntil: 'load',
        timeout: spec.timeoutMs,
      });
      await page
        .waitForLoadState('networkidle', { timeout: 5000 })
        .catch(() => {});
      if (spec.settle) await page.waitForTimeout(spec.settle);
      await page.screenshot({ path: file });
      console.log(`  ok ${file}`);
    } catch (err) {
      failures += 1;
      console.log(`  FAIL ${job.url}: ${err.message.split('\n')[0]}`);
    } finally {
      await page.close();
    }
  }
  await context.close();
}

await browser.close();
console.log(`FAILURES ${failures}`);
process.exit(failures ? 1 : 0);
