import type { DownloadLink } from './data';

export const fileName = (url: string): string =>
  decodeURIComponent(url.split('/download/').pop() ?? url);

const lower = (url: string): string => fileName(url).toLowerCase();
export { lower };

export const formatSize = (bytes?: number): string => {
  if (!bytes) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let v = bytes;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v >= 100 || i === 0 ? Math.round(v) : v.toFixed(1)} ${units[i]}`;
};

export const groupByApp = (
  list: DownloadLink[]
): [string, DownloadLink[]][] => {
  const apps = new Map<string, DownloadLink[]>();
  for (const l of list) {
    if (!apps.has(l.app)) apps.set(l.app, []);
    apps.get(l.app)!.push(l);
  }
  return [...apps.entries()].sort((a, b) => a[0].localeCompare(b[0]));
};

// ---- matrix tables: rows = apps, columns = platform buckets ----

// Bare target-triple binaries (omni-darwin-arm64, server-open-deck-…) have
// no extension and no cli-/desktop- prefix but are still CLI artifacts.
const isBareBin = (f: string): boolean =>
  !f.includes('.') &&
  !/^(desktop|mobile)-/.test(f) &&
  /(darwin|linux|windows|gnu|msvc|pc-)/.test(f);

export const isCli = (f: string): boolean =>
  f.startsWith('cli-') || f.startsWith('server-') || isBareBin(f);

export interface Column {
  label: string;
  test: (f: string) => boolean;
}

export const CLI_COLS: Column[] = [
  {
    label: 'macOS (Silicon)',
    test: (f) =>
      isCli(f) &&
      f.includes('darwin') &&
      (f.includes('aarch64') || f.includes('arm64')),
  },
  {
    label: 'macOS (Intel)',
    test: (f) =>
      isCli(f) &&
      f.includes('darwin') &&
      !f.includes('aarch64') &&
      !f.includes('arm64'),
  },
  {
    label: 'Linux',
    test: (f) => isCli(f) && (f.includes('linux') || f.includes('gnu')),
  },
  {
    label: 'Windows',
    test: (f) => isCli(f) && f.includes('windows'),
  },
];

const isAppleDesktop = (f: string): boolean =>
  /\.(dmg|app\.zip|pkg)$/.test(f) || f.includes('apple-darwin');

export const DESKTOP_COLS: Column[] = [
  {
    label: 'Apple Silicon',
    test: (f) => isAppleDesktop(f) && f.includes('aarch64'),
  },
  {
    label: 'Apple Intel',
    test: (f) =>
      isAppleDesktop(f) && !f.includes('aarch64') && !f.includes('arm64'),
  },
  {
    label: 'Linux',
    test: (f) =>
      /\.(deb|rpm|appimage)$/.test(f) ||
      (f.includes('linux') && !f.startsWith('cli-')),
  },
  {
    label: 'Windows',
    test: (f) => /\.(msi|exe)$/.test(f) && !f.startsWith('cli-'),
  },
];

export const EXT_COLS: Column[] = [
  { label: 'VS Code', test: (f) => f.endsWith('.vsix') },
  { label: 'Zed', test: (f) => f.includes('zed') },
  {
    label: 'JetBrains',
    test: (f) => f.includes('jetbrains') || f.includes('intellij'),
  },
];

export const isBrowserExt = (f: string): boolean =>
  /\.(crx|xpi)$/.test(f) ||
  /-v\d+\.zip$/.test(f) ||
  f.includes('extension-browser') ||
  f.includes('chrome') ||
  f.includes('firefox');

export const MODEL_COLS: Column[] = [
  { label: 'joblib (scikit-learn)', test: (f) => f.endsWith('.joblib') },
  { label: 'pkl (pickle)', test: (f) => f.endsWith('.pkl') },
  { label: 'pt (PyTorch)', test: (f) => f.endsWith('.pt') },
];

export const isModel = (f: string): boolean =>
  MODEL_COLS.some((c) => c.test(f));

export const BROWSER_COLS: Column[] = [
  { label: 'Chrome', test: (f) => f.endsWith('.crx') },
  { label: 'Firefox', test: (f) => f.endsWith('.xpi') },
  {
    label: 'Source',
    test: (f) => !f.endsWith('.crx') && !f.endsWith('.xpi'),
  },
];

export const isExtension = (f: string): boolean =>
  f.includes('extension') ||
  f.endsWith('.vsix') ||
  f.includes('zed') ||
  f.includes('jetbrains') ||
  f.includes('intellij') ||
  /\.(crx|xpi)$/.test(f) ||
  f.includes('chrome') ||
  f.includes('firefox');

export const isMobile = (f: string): boolean =>
  f.startsWith('mobile-') ||
  /\.(apk|aab|ipa)$/.test(f) ||
  f.includes('android') ||
  f.includes('ios');

export const MOBILE_COLS: Column[] = [
  {
    label: 'Android',
    test: (f) => f.includes('android') || /\.(apk|aab)$/.test(f),
  },
  {
    label: 'iOS',
    test: (f) => f.includes('ios') || f.endsWith('.ipa'),
  },
];

export const mobileLabel = (url: string): string => {
  const f = lower(url);
  if (f.endsWith('.apk')) return 'APK';
  if (f.endsWith('.aab')) return 'AAB';
  if (f.endsWith('.ipa')) return 'IPA';
  return f.includes('android') ? 'Android' : 'iOS';
};

export const isDesktop = (f: string): boolean =>
  !f.startsWith('cli-') &&
  !f.startsWith('server-') &&
  !f.startsWith('mobile-') &&
  (/^desktop-/.test(f) ||
    /\.(dmg|msi|exe|deb|rpm|appimage|pkg)$/.test(f) ||
    f.endsWith('.app.zip'));

export const fileExt = (url: string): string => {
  const fn = fileName(url);
  const lowerFn = fn.toLowerCase();
  if (lowerFn.endsWith('.app.zip')) return '.app.zip';
  if (lowerFn.endsWith('.appimage')) return '.AppImage';
  const m = fn.match(/\.(tar\.gz|[a-z0-9]{1,5})$/i);
  return m ? m[0].toLowerCase() : fn;
};

export const dotExt = (url: string): string => {
  const fn = fileName(url);
  const i = fn.lastIndexOf('.');
  return i >= 0 ? fn.slice(i).toLowerCase() : fn;
};

export const cliLabel = (url: string): string => {
  const f = lower(url);
  if (f.includes('darwin'))
    return f.includes('aarch64') || f.includes('arm64')
      ? 'macOS (Silicon)'
      : 'macOS (Intel)';
  if (f.includes('linux') || f.includes('gnu')) return 'Linux';
  if (f.includes('windows')) return 'Windows';
  return 'CLI';
};

export const browserLabel = (url: string): string => {
  const fn = fileName(url);
  const v = fn.match(/-v(\d+)[.-]/);
  const ext = fileExt(url);
  return v ? `v${v[1]}${ext}` : ext;
};
