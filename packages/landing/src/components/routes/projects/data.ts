import type { IconType } from 'react-icons';
import {
  PiBank,
  PiBarcode,
  PiBooks,
  PiBowlFood,
  PiBrain,
  PiBrowser,
  PiCalendarBlank,
  PiCamera,
  PiChartLineUp,
  PiCrown,
  PiDatabase,
  PiDesktop,
  PiChats,
  PiDevices,
  PiFileDoc,
  PiFileText,
  PiGithubLogo,
  PiGlobeHemisphereWest,
  PiHandSwipeLeft,
  PiHeadphones,
  PiImage,
  PiInstagramLogo,
  PiKanban,
  PiMagnifyingGlass,
  PiMicrophone,
  PiMusicNotes,
  PiNewspaper,
  PiPalette,
  PiPlanet,
  PiPlugs,
  PiPokerChip,
  PiPresentationChart,
  PiPuzzlePiece,
  PiRobot,
  PiSoccerBall,
  PiStrategy,
  PiTable,
  PiTag,
  PiToolbox,
  PiWatch,
  PiWaveSine,
  PiYoutubeLogo,
} from 'react-icons/pi';

export type ProjectSection =
  | 'Chess'
  | 'Companion'
  | 'Data Science'
  | 'Developer Tools'
  | 'Football'
  | 'Office'
  | 'Self-Host'
  | 'Showcase'
  | 'Utilities';

export interface Project {
  slug: string;
  title: string;
  icon: IconType;
  description: string;
  url: string;
  repo: string;
  section: ProjectSection;
}

export interface ProjectRow {
  slug: string;
  title: string;
  description: string;
  url: string;
  repo: string;
  section: ProjectSection;
}

export const PROJECT_ICONS: Record<string, IconType> = {
  ploras: PiBrain,
  'awesome-neuroscience': PiBrain,
  'open.voice': PiMicrophone,
  mars: PiPlanet,
  'stroke.fm': PiBrain,
  'opm.meg.fm': PiWaveSine,
  'opm.meg.toolkit': PiWaveSine,
  pokers: PiPokerChip,
  obrian: PiBrain,
  'open.bets': PiSoccerBall,
  api: PiPlugs,
  'open.base': PiDatabase,
  browsers: PiBrowser,
  'open.swiss.manager': PiCrown,
  'open.colors': PiPalette,
  'open.md': PiTag,
  omni: PiToolbox,
  'open.deck': PiDevices,
  'open.cv': PiFileText,
  'open.snap': PiCamera,
  'open.pad': PiHandSwipeLeft,
  tracers: PiMagnifyingGlass,
  'open.vectors': PiImage,
  'open.slides': PiPresentationChart,
  'open.tear.off.calendar': PiCalendarBlank,
  'open.chat': PiChats,
  'open.csv': PiTable,
  'open.pm': PiKanban,
  docslite: PiBooks,
  'brain.three.js': PiBrain,
  'design.system.design': PiPuzzlePiece,
  'companion.duolingo.com': PiMusicNotes,
  'open.asian.championship': PiSoccerBall,
  'open.american.championship': PiGlobeHemisphereWest,
  'open.champions.league': PiCrown,
  'open.fifa.world.cup': PiSoccerBall,
  'open.chess.championship': PiStrategy,
  'open.desktop': PiDesktop,
  'open.bank': PiBank,
  'companion.aldi.co.uk': PiBarcode,
  'companion.grab.food': PiBowlFood,
  'companion.chess.com': PiChartLineUp,
  'companion.claude.ai': PiRobot,
  'companion.github.com': PiGithubLogo,
  'companion.google.docs': PiFileDoc,
  'companion.garmin.com': PiWatch,
  'companion.hacker.news': PiNewspaper,
  'companion.instagram.com': PiInstagramLogo,
  'companion.spotify.com': PiHeadphones,
  'companion.youtube.com': PiYoutubeLogo,
};

export const PROJECT_SECTIONS: ProjectSection[] = [
  'Chess',
  'Companion',
  'Data Science',
  'Developer Tools',
  'Football',
  'Office',
  'Self-Host',
  'Showcase',
  'Utilities',
];
