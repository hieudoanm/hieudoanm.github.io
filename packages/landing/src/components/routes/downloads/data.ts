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
  'brain.three.js': 'Brain in Three.js',
  browsers: 'Browsers',
  colors: 'Colors',
  'companion.chess.com': 'Chess.com Companion',
  'companion.claude.ai': 'Claude Companion',
  'companion.duolingo.com': 'Duolingo Companion',
  'companion.github.com': 'GitHub Companion',
  'companion.google.docs': 'Google Docs Companion',
  'companion.grab.food': 'Grab Food Companion',
  'companion.hacker.news': 'Hacker News Companion',
  'companion.instagram.com': 'Instagram Companion',
  'companion.spotify.com': 'Spotify Companion',
  'companion.youtube.com': 'YouTube Companion',
  docslite: 'Docslite',
  mars: 'Mars',
  omni: 'Omni',
  'open.base': 'OpenBase',
  'open.champions.league': 'Open Champions League',
  'open.cv': 'OpenCV',
  'open.deck': 'OpenDeck',
  'open.md': 'OpenMD',
  'open.snap': 'Open Snap',
  'open.swiss.manager': 'OpenSwissManager',
  'open.tear.off.calendar': 'Tear-off Calendar',
  'open.vectors': 'Open Vectors',
  'opm.meg.fm': 'OPM-MEG FM',
  'opm.meg.toolkit': 'OPM-MEG Toolkit',
  pokers: 'Pokers',
  'stroke.fm': 'Stroke FM',
  tracers: 'Tracers',
};

export const appName = (app: string): string => APP_NAMES[app] || app;

// Apps without a /downloads/ page on their Pages site fall back to the root.
const PAGES_ROOT_ONLY = new Set(['companion.duolingo.com', 'omni']);

export const pagesUrl = (app: string): string =>
  PAGES_ROOT_ONLY.has(app)
    ? `${APPS_BASE}/${app}/`
    : `${APPS_BASE}/${app}/downloads/`;
