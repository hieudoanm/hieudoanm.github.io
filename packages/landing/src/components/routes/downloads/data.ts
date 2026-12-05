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
  backers: 'Backers',
  browsers: 'Browsers',
  chess: 'Chess',
  'companion.chess.com': 'Chess.com Companion',
  'companion.claude.ai': 'Claude Companion',
  'companion.github.com': 'GitHub Companion',
  'companion.garmin.com': 'Garmin Companion',
  'companion.hacker.news': 'Hacker News Companion',
  'companion.instagram.com': 'Instagram Companion',
  'companion.spotify.com': 'Spotify Companion',
  'companion.youtube.com': 'YouTube Companion',
  colors: 'Colors',
  disco: 'Disco',
  fdr: 'Food & Drink',
  'free.tokens': 'Free Tokens',
  linguae: 'Linguae',
  mars: 'Mars',
  markers: 'Markers',
  monkey: 'Monkey',
  'neuro.imagers': 'Neuro Imagers',
  omni: 'Omni',
  'open.deck': 'OpenDeck',
  resume: 'Resume',
  tracers: 'Tracers',
  transcribers: 'Transcribers',
  vectors: 'Vectors',
};

export const appName = (app: string): string => APP_NAMES[app] || app;

// Apps without a /downloads/ page on their Pages site fall back to the root.
const PAGES_ROOT_ONLY = new Set(['disco', 'omni']);

export const pagesUrl = (app: string): string =>
  PAGES_ROOT_ONLY.has(app)
    ? `${APPS_BASE}/${app}/`
    : `${APPS_BASE}/${app}/downloads/`;
