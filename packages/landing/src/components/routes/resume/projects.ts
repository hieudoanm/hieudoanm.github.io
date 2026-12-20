import type { ResumeProject } from './types';

export const RESUME_PROJECTS: ResumeProject[] = [
  {
    name: 'OpenBase',
    description:
      'Back-end as a Service in a single Rust binary — auth, document DB on SQLite, realtime, webhooks, cron, secrets and an MCP server.',
    highlights: [
      'Auth, document DB, realtime, webhooks, cron and secrets in one Rust binary',
      'MCP server exposes the platform to LLM tooling',
      'Self-contained deployment with no external services required',
    ],
    url: 'https://github.com/hieudoanm/open.base',
  },
  {
    name: 'OpenVoice',
    description:
      'Local-first voice toolkit — language detection, dictation, and speech synthesis. CLI and TUI, no cloud, no pretrained weights.',
    highlights: [
      'Character-level language detection model running fully on-device',
      'Microphone dictation with local Whisper transcription and SQLite history',
      'Speech synthesis pipelines (baseline TTS + XTTS-v2 voice cloning)',
      'Terminal UI for dictation, history, dictionary, and settings',
      'No cloud calls and no pretrained weights',
    ],
    url: 'https://github.com/hieudoanm/open.voice',
  },
  {
    name: 'Mars',
    description:
      'Interactive computing platform — notebook and machine-learning studio in Rust with a Tauri desktop app.',
    highlights: [
      'Combines a notebook and machine-learning studio in a single desktop app',
      'Rust core packaged through Tauri for native performance',
      'TypeScript frontend for interactive data exploration',
    ],
    url: 'https://github.com/hieudoanm/mars',
  },
  {
    name: 'Stroke Model',
    description:
      'Masked spatiotemporal transformer for stroke-aware fMRI representation learning — five model presets from xtiny to large, NPZ window datasets, and synthetic smoke training.',
    highlights: [
      'Five verified model presets (xtiny, tiny, small, base, large) with monotonic parameter scaling',
      'Masked autoencoder over fsLR grayordinate space-time tokens',
      "Informed by Meta's Universal Brain fMRI design; independent implementation",
    ],
    url: 'https://github.com/hieudoanm/stroke.model',
  },
  {
    name: 'Tracers',
    description:
      'High-performance, multi-language code intelligence and dependency-graph analysis — fast enough to run on every commit.',
    highlights: [
      'Multi-language parsing for code intelligence and dependency graphs',
      'Incremental analysis fast enough to run on every commit',
      'Rust implementation built for CI-time budgets',
    ],
    url: 'https://github.com/hieudoanm/tracers',
  },
  {
    name: 'Open Vectors',
    description:
      'Raster ↔ vector conversion in Rust — PNG/JPEG to clean SVG paths and back, with editor and browser extensions.',
    highlights: [
      'Converts PNG/JPEG rasters to clean, editable SVG paths',
      'Round-trip vector-to-raster conversion',
      'Ships with editor and browser extensions',
    ],
    url: 'https://github.com/hieudoanm/open.vectors',
  },
];
