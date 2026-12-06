import type { IconType } from 'react-icons';
import {
  PiBank,
  PiBowlFood,
  PiBrain,
  PiBrowser,
  PiChartLineUp,
  PiCrown,
  PiDatabase,
  PiDevices,
  PiFileText,
  PiGithubLogo,
  PiHandWaving,
  PiHeadphones,
  PiImage,
  PiInstagramLogo,
  PiKey,
  PiMagnifyingGlass,
  PiMapTrifold,
  PiMicrophone,
  PiMusicNotes,
  PiNewspaper,
  PiPalette,
  PiPlanet,
  PiPlugs,
  PiPuzzlePiece,
  PiRobot,
  PiSoccerBall,
  PiTable,
  PiTag,
  PiTextAa,
  PiToolbox,
  PiTranslate,
  PiWatch,
  PiYoutubeLogo,
} from 'react-icons/pi';

export type ProjectSection =
  'Data Science' | 'Applications' | 'Showcase' | 'Companion Apps';

export interface Project {
  slug: string;
  title: string;
  icon: IconType;
  description: string;
  url: string;
  repo: string;
  section: ProjectSection;
}

export const PROJECTS: Project[] = [
  // Data Science
  {
    slug: 'awesome-neuroscience',
    title: 'Awesome Neuroscience',
    icon: PiBrain,
    description:
      'Curated directory of the neuroscience ecosystem — companies, software, datasets, research and education resources — as structured data plus a searchable static site.',
    url: 'https://hieudoanm.github.io/awesome-neuroscience/',
    repo: 'https://github.com/hieudoanm/awesome-neuroscience',
    section: 'Data Science',
  },
  {
    slug: 'linguae',
    title: 'Linguae',
    icon: PiTranslate,
    description:
      'Detect the language of text with a local character-level model — no cloud, no pretrained weights, no network calls.',
    url: 'https://hieudoanm.github.io/linguae/',
    repo: 'https://github.com/hieudoanm/linguae',
    section: 'Data Science',
  },
  {
    slug: 'mars',
    title: 'Mars',
    icon: PiPlanet,
    description:
      'Interactive computing platform in Rust — executable notebooks, six language runtimes, and an ML studio that trains ONNX models.',
    url: 'https://hieudoanm.github.io/mars/',
    repo: 'https://github.com/hieudoanm/mars',
    section: 'Data Science',
  },
  {
    slug: 'neuro.imagers',
    title: 'NeuroImager',
    icon: PiBrain,
    description:
      'Local-first desktop workspace for EEG, MEG, and MRI research data — Tauri + React frontend over Rust crates.',
    url: 'https://hieudoanm.github.io/neuro.imagers/',
    repo: 'https://github.com/hieudoanm/neuro.imagers',
    section: 'Data Science',
  },
  {
    slug: 'signers',
    title: 'Signers',
    icon: PiHandWaving,
    description:
      'American Sign Language alphabet recogniser — MediaPipe hand landmarks to a shared Python+Rust dataset contract, classifier training, ONNX export, and realtime webcam inference.',
    url: 'https://hieudoanm.github.io/signers/',
    repo: 'https://github.com/hieudoanm/signers',
    section: 'Data Science',
  },
  {
    slug: 'soccers',
    title: 'Soccers',
    icon: PiSoccerBall,
    description:
      'Historical football data platform: ~300k matches and event-level stats in SQLite via Prisma 8, with Mars-notebook analysis posts.',
    url: 'https://hieudoanm.github.io/soccers/',
    repo: 'https://github.com/hieudoanm/soccers',
    section: 'Data Science',
  },
  // Applications (Software Development)
  {
    slug: 'api',
    title: 'API',
    icon: PiPlugs,
    description:
      'Convert OpenAPI 3.x specs into ready-to-import collections for Postman, Bruno, Insomnia, and 7 more clients — one Rust CLI, MCP server, and in-browser WASM.',
    url: 'https://hieudoanm.github.io/api/',
    repo: 'https://github.com/hieudoanm/api',
    section: 'Applications',
  },
  {
    slug: 'backers',
    title: 'Backers',
    icon: PiDatabase,
    description:
      'Back-end as a Service: auth, database, files, realtime, webhooks, cron, secrets and MCP in one Rust binary on SQLite.',
    url: 'https://hieudoanm.github.io/backers/',
    repo: 'https://github.com/hieudoanm/backers',
    section: 'Applications',
  },
  {
    slug: 'browsers',
    title: 'Browsers',
    icon: PiBrowser,
    description:
      'A Servo-powered browser runtime as a library, CLI, and HTTP server — headless screenshots, scraping, and MCP tools from one Rust binary.',
    url: 'https://hieudoanm.github.io/browsers/',
    repo: 'https://github.com/hieudoanm/browsers',
    section: 'Applications',
  },
  {
    slug: 'chess',
    title: 'Chess',
    icon: PiCrown,
    description:
      'A UCI-compatible chess engine in Rust — alpha-beta search, incremental NNUE evaluation, and an MCP server for AI agents.',
    url: 'https://hieudoanm.github.io/chess/',
    repo: 'https://github.com/hieudoanm/chess',
    section: 'Applications',
  },
  {
    slug: 'colors',
    title: 'Colors',
    icon: PiPalette,
    description:
      'Colour toolkit in Rust — convert any notation, generate palettes and schemes, check contrast — CLI plus 17 WASM-powered tools in the browser.',
    url: 'https://hieudoanm.github.io/colors/',
    repo: 'https://github.com/hieudoanm/colors',
    section: 'Applications',
  },
  {
    slug: 'companion.grab.food',
    title: 'Grab Food Companion',
    icon: PiBowlFood,
    description:
      'A small, fast food-picker app: spin a country wheel or dish reel, browse menus, or follow Sheldons weekly schedule.',
    url: 'https://hieudoanm.github.io/companion.grab.food/',
    repo: 'https://github.com/hieudoanm/companion.grab.food',
    section: 'Companion Apps',
  },
  {
    slug: 'free.tokens',
    title: 'Free Tokens',
    icon: PiKey,
    description:
      'Local OpenAI-compatible proxy for free-tier LLM providers — aggregate free models behind one localhost /v1 endpoint with failover routing.',
    url: 'https://hieudoanm.github.io/free.tokens/',
    repo: 'https://github.com/hieudoanm/free.tokens',
    section: 'Applications',
  },
  {
    slug: 'markers',
    title: 'Markers',
    icon: PiTag,
    description:
      'Markdown → static site generator plus a GROBID PDF→Markdown pipeline with a searchable corpus, MCP server, and Tauri desktop app — all in Rust.',
    url: 'https://hieudoanm.github.io/markers/',
    repo: 'https://github.com/hieudoanm/markers',
    section: 'Applications',
  },
  {
    slug: 'omni',
    title: 'Omni',
    icon: PiToolbox,
    description:
      'Personal toolbox monorepo: a mini-apps store on the web, the omni CLI, and the hieudoanm agent harness — one Rust workspace, one pnpm workspace.',
    url: 'https://hieudoanm.github.io/omni/',
    repo: 'https://github.com/hieudoanm/omni',
    section: 'Applications',
  },
  {
    slug: 'open.deck',
    title: 'OpenDeck',
    icon: PiDevices,
    description:
      'Turn an old phone into a Steam Deck-style remote desktop companion — Rust screen-capture server, Android/iOS clients, native desktop companions.',
    url: 'https://hieudoanm.github.io/open.deck/',
    repo: 'https://github.com/hieudoanm/open.deck',
    section: 'Applications',
  },
  {
    slug: 'resume',
    title: 'Resume',
    icon: PiFileText,
    description:
      'Rust CLI that renders YAML resumes to Markdown, HTML, and PDF — plus a browser resume editor on GitHub Pages.',
    url: 'https://hieudoanm.github.io/resume/',
    repo: 'https://github.com/hieudoanm/resume',
    section: 'Applications',
  },
  {
    slug: 'tracers',
    title: 'Tracers',
    icon: PiMagnifyingGlass,
    description:
      'A high-performance, multi-language code intelligence and graph analysis tool.',
    url: 'https://hieudoanm.github.io/tracers/',
    repo: 'https://github.com/hieudoanm/tracers',
    section: 'Applications',
  },
  {
    slug: 'transcribers',
    title: 'Transcribers',
    icon: PiMicrophone,
    description:
      'Extract transcripts from video and audio files locally with ffmpeg and whisper.cpp.',
    url: 'https://hieudoanm.github.io/transcribers/',
    repo: 'https://github.com/hieudoanm/transcribers',
    section: 'Applications',
  },
  {
    slug: 'vectors',
    title: 'Vectors',
    icon: PiImage,
    description:
      'Turn PNG and JPEG images into clean SVG paths — and rasterize SVG back to PNG at any size — entirely offline.',
    url: 'https://hieudoanm.github.io/vectors/',
    repo: 'https://github.com/hieudoanm/vectors',
    section: 'Applications',
  },
  {
    slug: 'tablebase',
    title: 'Tablebase',
    icon: PiTable,
    description:
      'High-performance CSV and TSV viewer/editor CLI and workspace tool in Rust with SQLite backend integration.',
    url: 'https://hieudoanm.github.io/tablebase/',
    repo: 'https://github.com/hieudoanm/tablebase',
    section: 'Applications',
  },
  // Showcase
  {
    slug: 'brain.three.js',
    title: 'Brain in Three.js',
    icon: PiBrain,
    description:
      'Interactive 3D brain visualizations — a GLB mesh exploded into ~10k GPU-instanced particles with custom GLSL shaders.',
    url: 'https://hieudoanm.github.io/brain.three.js/',
    repo: 'https://github.com/hieudoanm/brain.three.js',
    section: 'Showcase',
  },
  {
    slug: 'design.system.design',
    title: 'Design (System) Design',
    icon: PiPuzzlePiece,
    description:
      'A design system monorepo for building consistent, accessible UI components and documentation.',
    url: 'https://hieudoanm.github.io/design.system.design/',
    repo: 'https://github.com/hieudoanm/design.system.design',
    section: 'Showcase',
  },
  {
    slug: 'disco',
    title: 'Disco',
    icon: PiMusicNotes,
    description:
      'Duolingo-style language learning: vocabulary, dictionary, sign-language recognition, and an ear-training music game — Next.js + Tauri.',
    url: 'https://hieudoanm.github.io/disco/',
    repo: 'https://github.com/hieudoanm/disco',
    section: 'Showcase',
  },
  {
    slug: 'macron',
    title: 'Macron',
    icon: PiTextAa,
    description:
      'WordsAPI → linked markdown knowledge base and an interactive word-relationship graph published on GitHub Pages.',
    url: 'https://hieudoanm.github.io/macron/',
    repo: 'https://github.com/hieudoanm/macron',
    section: 'Showcase',
  },
  {
    slug: 'svg.maps',
    title: 'SVG Maps',
    icon: PiMapTrifold,
    description:
      'A collection of country and world maps as clean, resolution-independent SVGs — plus a static gallery site to browse, preview, and download them.',
    url: 'https://hieudoanm.github.io/svg.maps/',
    repo: 'https://github.com/hieudoanm/svg.maps',
    section: 'Showcase',
  },
  {
    slug: 'open.bank',
    title: 'Open Bank',
    icon: PiBank,
    description:
      'A full-stack banking demo: Go microservices, Cassandra, Kafka sagas, and a React frontend — with a static landing page on GitHub Pages.',
    url: 'https://hieudoanm.github.io/open.bank/',
    repo: 'https://github.com/hieudoanm/open.bank',
    section: 'Showcase',
  },
  // Companion Apps
  {
    slug: 'companion.chess.com',
    title: 'Chess.com Companion',
    icon: PiChartLineUp,
    description:
      'Personal chess hub: live stats mini-apps built on the public chess.com API, plus Chess Unlocked — a browser extension that unlocks Chess.com premium features via Lichess.',
    url: 'https://hieudoanm.github.io/companion.chess.com/',
    repo: 'https://github.com/hieudoanm/companion.chess.com',
    section: 'Companion Apps',
  },
  {
    slug: 'companion.claude.ai',
    title: 'Claude.ai',
    icon: PiRobot,
    description:
      'Claude usage tracker: a browser extension showing 5-hour session and weekly plan limits on claude.ai.',
    url: 'https://hieudoanm.github.io/companion.claude.ai/',
    repo: 'https://github.com/hieudoanm/companion.claude.ai',
    section: 'Companion Apps',
  },
  {
    slug: 'companion.github.com',
    title: 'GitHub Companion',
    icon: PiGithubLogo,
    description:
      'Browser extension that opens GitHub links in a new tab automatically — MV2 + MV3 builds.',
    url: 'https://hieudoanm.github.io/companion.github.com/',
    repo: 'https://github.com/hieudoanm/companion.github.com',
    section: 'Companion Apps',
  },
  {
    slug: 'companion.garmin.com',
    title: 'Garmin',
    icon: PiWatch,
    description:
      'Garmin watchfaces: 16 Connect IQ watchface apps for the Forerunner 55 (240×240 MIP), plus a gallery and docs site.',
    url: 'https://hieudoanm.github.io/companion.garmin.com/',
    repo: 'https://github.com/hieudoanm/companion.garmin.com',
    section: 'Companion Apps',
  },
  {
    slug: 'companion.hacker.news',
    title: 'Hacker News',
    icon: PiNewspaper,
    description:
      'Hacker News companion: browser extension for login/reset pages, a top-posts site, and Tauri mobile apps.',
    url: 'https://hieudoanm.github.io/companion.hacker.news/',
    repo: 'https://github.com/hieudoanm/companion.hacker.news',
    section: 'Companion Apps',
  },
  {
    slug: 'companion.instagram.com',
    title: 'Instagram',
    icon: PiInstagramLogo,
    description:
      'Instagram media downloader: a browser extension that saves post images, carousels, and videos in full resolution via the right-click menu.',
    url: 'https://hieudoanm.github.io/companion.instagram.com/',
    repo: 'https://github.com/hieudoanm/companion.instagram.com',
    section: 'Companion Apps',
  },
  {
    slug: 'companion.spotify.com',
    title: 'Spotify Wrapped',
    icon: PiHeadphones,
    description:
      'Privacy-first Spotify Wrapped: analyze your own data export in the browser or via a Rust CLI — top artists, streaks, and listening personality, zero uploads.',
    url: 'https://hieudoanm.github.io/companion.spotify.com/',
    repo: 'https://github.com/hieudoanm/companion.spotify.com',
    section: 'Companion Apps',
  },
  {
    slug: 'companion.youtube.com',
    title: 'YouTube',
    icon: PiYoutubeLogo,
    description:
      'YouTube companion: a browser extension that hides Shorts everywhere and adds watch-page quick actions (Not interested, Save to Watch Later).',
    url: 'https://hieudoanm.github.io/companion.youtube.com/',
    repo: 'https://github.com/hieudoanm/companion.youtube.com',
    section: 'Companion Apps',
  },
];

export const PROJECT_SECTIONS: ProjectSection[] = [
  'Data Science',
  'Applications',
  'Showcase',
  'Companion Apps',
];
