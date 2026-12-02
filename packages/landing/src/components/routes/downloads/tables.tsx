import type { FC, ReactNode } from 'react';
import { PiDownloadSimple } from 'react-icons/pi';
import { appName, pagesUrl, type DownloadLink } from './data';
import {
  fileName,
  fileExt,
  formatSize,
  groupByApp,
  lower,
  type Column,
} from './classify';

const DL_ICON = <PiDownloadSimple className="ml-1 inline h-3 w-3" />;

const AppCell: FC<{ app: string }> = ({ app }) => (
  <>
    <a
      href={pagesUrl(app)}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary hover:underline">
      {appName(app)}
    </a>{' '}
    <a
      href={`https://github.com/hieudoanm/${app}`}
      target="_blank"
      rel="noopener noreferrer"
      className="text-base-content/50 hover:text-primary text-xs">
      GitHub
    </a>
  </>
);

interface CellMatch {
  link: DownloadLink;
  label: string;
}

const cellMatches = (
  links: DownloadLink[],
  test: (f: string) => boolean,
  labelFn: (url: string) => string
): CellMatch[] =>
  links
    .filter((l) => test(lower(l.url)))
    .sort((a, b) => {
      const sa = lower(a.url).includes('aarch64') ? 0 : 1;
      const sb = lower(b.url).includes('aarch64') ? 0 : 1;
      return sa - sb;
    })
    .map((link) => ({ link, label: labelFn(link.url) }));

const MatrixCell: FC<{
  matches: CellMatch[];
}> = ({ matches }) => {
  if (!matches.length)
    return <td className="text-base-content/30 px-3 py-2">—</td>;
  return (
    <td className="px-3 py-2">
      {matches.map(({ link, label }) => {
        const size = formatSize(link.size);
        const fn = fileName(link.url);
        return (
          <div key={link.url} className="leading-snug">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              title={`${fn}${size ? ` — ${size}` : ''}`}
              className="text-primary hover:underline">
              {label}
              {DL_ICON}
            </a>
            {size && (
              <span className="text-base-content/40 ml-1 text-xs">
                ({size})
              </span>
            )}
          </div>
        );
      })}
    </td>
  );
};

const tableClass = 'table table-sm w-full border-separate border-spacing-0';
const thClass =
  'text-base-content/60 border-base-300 border-b px-3 py-2 text-left text-xs font-medium whitespace-nowrap';
const tdClass = 'border-base-300/50 border-b px-3 py-2 align-top';

export const MatrixTable: FC<{
  title: string;
  links: DownloadLink[];
  cols: Column[];
  labelFn?: (url: string) => string;
}> = ({ title, links, cols, labelFn = fileName }) => {
  const apps = groupByApp(links);
  if (!apps.length) return null;
  return (
    <section className="py-6 first:pt-0">
      <h2 className="mb-3 text-lg">
        {title}{' '}
        <span className="text-base-content/50 badge badge-sm">
          {apps.length} apps
        </span>
      </h2>
      <div className="border-base-300 overflow-x-auto rounded-xl border">
        <table className={tableClass}>
          <thead>
            <tr>
              <th className={thClass}>No.</th>
              <th className={thClass}>App</th>
              {cols.map((c) => (
                <th key={c.label} className={thClass}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {apps.map(([app, appLinks], i) => (
              <tr key={app} className="hover:bg-base-200/40">
                <td className={`${tdClass} text-base-content/40 w-10`}>
                  {i + 1}
                </td>
                <td className={`${tdClass} whitespace-nowrap`}>
                  <AppCell app={app} />
                </td>
                {cols.map((c) => (
                  <MatrixCell
                    key={c.label}
                    matches={cellMatches(appLinks, c.test, labelFn)}
                  />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export const OtherTable: FC<{ links: DownloadLink[] }> = ({ links }) => {
  if (!links.length) return null;
  const rows: ReactNode[] = [];
  let no = 0;
  for (const [app, files] of groupByApp(links)) {
    for (const f of files) {
      const fn = fileName(f.url);
      rows.push(
        <tr key={f.url} className="hover:bg-base-200/40">
          <td className={`${tdClass} text-base-content/40 w-10`}>{++no}</td>
          <td className={`${tdClass} whitespace-nowrap`}>
            <AppCell app={app} />
          </td>
          <td className={tdClass}>
            <a
              href={f.url}
              target="_blank"
              rel="noopener noreferrer"
              title={fn}
              className="text-primary hover:underline">
              {fn}
              {DL_ICON}
            </a>
          </td>
          <td className={`${tdClass} whitespace-nowrap`}>{f.platform}</td>
          <td className={`${tdClass} whitespace-nowrap`}>
            {formatSize(f.size)}
          </td>
        </tr>
      );
    }
  }
  return (
    <section className="py-6 first:pt-0">
      <h2 className="mb-3 text-lg">
        Other files{' '}
        <span className="text-base-content/50 badge badge-sm">
          {links.length}
        </span>
      </h2>
      <div className="border-base-300 overflow-x-auto rounded-xl border">
        <table className={tableClass}>
          <thead>
            <tr>
              <th className={thClass}>No.</th>
              <th className={thClass}>App</th>
              <th className={thClass}>File</th>
              <th className={thClass}>Platform</th>
              <th className={thClass}>Size</th>
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </table>
      </div>
    </section>
  );
};
