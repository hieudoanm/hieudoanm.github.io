'use client';

import type { FC } from 'react';
import { useMemo, useState } from 'react';
import downloadsJson from './downloads.json';
import type { DownloadLink } from './data';
import {
  BROWSER_COLS,
  CLI_COLS,
  DESKTOP_COLS,
  EXT_COLS,
  MODEL_COLS,
  browserLabel,
  cliLabel,
  dotExt,
  fileExt,
  fileName,
  isBrowserExt,
  isCli,
  isDesktop,
  isExtension,
  isMobile,
  isModel,
  MOBILE_COLS,
  mobileLabel,
  lower,
} from './classify';
import { MatrixTable, OtherTable } from './tables';

const DOWNLOADS = downloadsJson as DownloadLink[];

interface Categorized {
  cli: DownloadLink[];
  desktop: DownloadLink[];
  mobile: DownloadLink[];
  ext: DownloadLink[];
  browser: DownloadLink[];
  model: DownloadLink[];
  other: DownloadLink[];
}

const categorize = (list: DownloadLink[]): Categorized => {
  const cliAll = list.filter((l) => isCli(lower(l.url)));
  const inCliCols = (l: DownloadLink) =>
    CLI_COLS.some((c) => c.test(lower(l.url)));
  const f = (l: DownloadLink) => lower(l.url);
  const result: Categorized = {
    cli: cliAll.filter(inCliCols),
    desktop: list.filter(
      (l) => !isCli(f(l)) && isDesktop(f(l)) && !isExtension(f(l))
    ),
    mobile: list.filter((l) => isMobile(f(l))),
    ext: list.filter((l) => isExtension(f(l)) && !isBrowserExt(f(l))),
    browser: list.filter((l) => isBrowserExt(f(l))),
    model: list.filter((l) => isModel(f(l))),
    other: [],
  };
  result.other = list.filter(
    (l) =>
      !isCli(f(l)) &&
      !isDesktop(f(l)) &&
      !isMobile(f(l)) &&
      !isExtension(f(l)) &&
      !isBrowserExt(f(l)) &&
      !isModel(f(l))
  );
  result.other.push(...cliAll.filter((l) => !inCliCols(l)));
  return result;
};

export const DownloadsView: FC = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOWNLOADS;
    return DOWNLOADS.filter(
      (l) =>
        l.app.toLowerCase().includes(q) ||
        fileName(l.url).toLowerCase().includes(q)
    );
  }, [query]);

  const c = useMemo(() => categorize(filtered), [filtered]);
  const appCount = new Set(DOWNLOADS.map((l) => l.app)).size;
  const hasResults =
    c.cli.length +
      c.desktop.length +
      c.mobile.length +
      c.ext.length +
      c.browser.length +
      c.model.length +
      c.other.length >
    0;

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10">
      <header className="flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="badge badge-primary mb-6 rounded-full">
            All projects
          </span>
          <h1 className="mb-3 text-4xl md:text-5xl">Downloads</h1>
          <p className="text-base-content/80 max-w-2xl text-sm leading-relaxed">
            {DOWNLOADS.length} files across {appCount} apps — latest release
            assets. Regenerate with{' '}
            <code className="text-xs">scripts/query-downloads.py</code>.
          </p>
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter apps or files…"
          aria-label="Filter apps or files"
          autoComplete="off"
          className="input input-bordered w-full md:w-72"
        />
      </header>

      {hasResults ? (
        <>
          <MatrixTable
            title="CLI"
            links={c.cli}
            cols={CLI_COLS}
            labelFn={cliLabel}
          />
          <MatrixTable
            title="Desktop apps"
            links={c.desktop}
            cols={DESKTOP_COLS}
            labelFn={fileExt}
          />
          <MatrixTable
            title="Mobile apps"
            links={c.mobile}
            cols={MOBILE_COLS}
            labelFn={mobileLabel}
          />
          <MatrixTable
            title="Editor extensions"
            links={c.ext}
            cols={EXT_COLS}
            labelFn={fileExt}
          />
          <MatrixTable
            title="Browser extensions"
            links={c.browser}
            cols={BROWSER_COLS}
            labelFn={browserLabel}
          />
          <MatrixTable
            title="ML Models"
            links={c.model}
            cols={MODEL_COLS}
            labelFn={dotExt}
          />
          <OtherTable links={c.other} />
        </>
      ) : (
        <p className="text-base-content/60 py-16 text-center">
          No downloads match your filter.
        </p>
      )}
    </div>
  );
};

DownloadsView.displayName = 'DownloadsView';
