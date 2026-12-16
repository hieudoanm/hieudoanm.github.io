export interface DownloadLink {
  app: string;
  platform: string;
  label: string;
  size: number;
  url: string;
}

export const APPS_BASE = 'https://hieudoanm.github.io';

export const APP_NAMES: Record<string, string> = {
  api: 'API',
  'open.base': 'OpenBase',
  browsers: 'Browsers',
  chess: 'Chess',
  'companion.chess.com': 'Chess.com Companion',
  'companion.claude.ai': 'Claude Companion',
  'companion.github.com': 'GitHub Companion',
  'companion.garmin.com': 'Garmin Companion',
  'companion.grab.food': 'Grab Food Companion',
  'companion.hacker.news': 'Hacker News Companion',
  'companion.instagram.com': 'Instagram Companion',
  'companion.spotify.com': 'Spotify Companion',
  'companion.youtube.com': 'YouTube Companion',
  colors: 'Colors',
  disco: 'Disco',
  'open.voice': 'OpenVoice',
  mars: 'Mars',
  'open.md': 'OpenMD',
  'stroke.model': 'Stroke Model',
  'opm.meg.model': 'OPM MEG Model',
  obrian: 'Obrian',
  omni: 'Omni',
  'open.deck': 'OpenDeck',
  'open.csv': 'OpenCSV',
  resume: 'Resume',
  tracers: 'Tracers',
  vectors: 'Vectors',
};

export const appName = (app: string): string => APP_NAMES[app] || app;

// Apps without a /downloads/ page on their Pages site fall back to the root.
const PAGES_ROOT_ONLY = new Set(['disco', 'omni']);

export const pagesUrl = (app: string): string =>
  PAGES_ROOT_ONLY.has(app)
    ? `${APPS_BASE}/${app}/`
    : `${APPS_BASE}/${app}/downloads/`;
