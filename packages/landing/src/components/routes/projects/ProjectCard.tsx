import type { FC } from 'react';
import type { IconType } from 'react-icons';
import {
  PiAppWindow,
  PiChartBar,
  PiFolderOpen,
  PiGameController,
  PiGithubLogo,
  PiGlobe,
  PiPuzzlePiece,
  PiBriefcase,
  PiHardDrives,
  PiSoccerBall,
  PiSparkle,
  PiStrategy,
  PiTerminalWindow,
} from 'react-icons/pi';
import type { Project, ProjectSection } from './data';

export const SECTION_ICONS: Record<ProjectSection, IconType> = {
  'Self-Host': PiHardDrives,
  Office: PiBriefcase,
  'Developer Tools': PiTerminalWindow,
  Football: PiSoccerBall,
  Games: PiGameController,
  Chess: PiStrategy,
  'Data Science': PiChartBar,
  Utilities: PiAppWindow,
  Showcase: PiSparkle,
  Companion: PiPuzzlePiece,
};

const repoName = (url: string): string =>
  url.split('/').filter(Boolean).pop() ?? '';

const ciBadge = (repo: string): string =>
  `https://github.com/hieudoanm/${repoName(repo)}/actions/workflows/ci.yaml/badge.svg?branch=master&event=push&style=flat`;

const ciRuns = (repo: string): string =>
  `https://github.com/hieudoanm/${repoName(repo)}/actions?query=branch%3Amaster`;

const licenseBadge = (repo: string): string =>
  `https://img.shields.io/github/license/hieudoanm/${repoName(repo)}?style=flat`;

const cardClass =
  'border-base-content/15 bg-base-200/40 hover:shadow-base-content/30 group flex overflow-hidden rounded-2xl border shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl';

const MetaBadges: FC<{ project: Project }> = ({ project }) => (
  <div className="-mt-1 flex w-fit items-center gap-2">
    <a
      href={ciRuns(project.repo)}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.title} CI status on master`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={ciBadge(project.repo)}
        alt="CI status on master"
        width={120}
        height={20}
        loading="lazy"
        className="h-4 w-auto"
      />
    </a>
    <a
      href={project.repo}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.title} license`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={licenseBadge(project.repo)}
        alt="License"
        width={120}
        height={20}
        loading="lazy"
        className="h-4 w-auto"
      />
    </a>
  </div>
);

const ProjectLinks: FC<{ project: Project }> = ({ project }) => (
  <div className="flex items-center gap-4 text-sm">
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="text-primary hover:underline">
      <PiGlobe className="mr-1 inline h-3.5 w-3.5" />
      Visit site
    </a>
    <a
      href={project.repo}
      target="_blank"
      rel="noreferrer"
      className="text-base-content/70 hover:text-primary">
      <PiGithubLogo className="mr-1 inline h-3.5 w-3.5" />
      Source
    </a>
  </div>
);

const Title: FC<{ project: Project; className?: string }> = ({
  project,
  className = '',
}) => {
  const Icon = project.icon;
  return (
    <h3 className={`flex items-center gap-2 text-lg ${className}`}>
      <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
      {project.title}
    </h3>
  );
};

export const ProjectCard: FC<{ project: Project }> = ({ project }) => (
  <article className={`${cardClass} flex-col`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={`/projects/${project.slug}/desktop.png`}
      alt={`${project.title} screenshot`}
      width={1280}
      height={720}
      loading="lazy"
      className="aspect-[2/1] w-full object-cover object-top"
    />
    <div className="flex flex-1 flex-col gap-3 p-5">
      <Title project={project} />
      <MetaBadges project={project} />
      <p className="text-base-content/70 flex-1 text-sm leading-relaxed">
        {project.description}
      </p>
      <ProjectLinks project={project} />
    </div>
  </article>
);

export const ProjectListItem: FC<{ project: Project }> = ({ project }) => (
  <article className={`${cardClass} flex-col sm:flex-row`}>
    {}
    <div className="h-40 w-20 shrink-0 self-stretch sm:h-auto sm:w-24">
      <img
        src={`/projects/${project.slug}/mobile.png`}
        alt={`${project.title} mobile screenshot`}
        width={810}
        height={1440}
        loading="lazy"
        className="h-full w-full object-cover object-top"
      />
    </div>
    <div className="flex flex-1 flex-col justify-center gap-2 p-5">
      <Title project={project} className="text-base" />
      <MetaBadges project={project} />
      <p className="text-base-content/70 line-clamp-2 text-sm leading-relaxed">
        {project.description}
      </p>
      <ProjectLinks project={project} />
    </div>
  </article>
);

export const ProjectMinimalItem: FC<{ project: Project }> = ({ project }) => {
  const Icon = project.icon;
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="group flex items-baseline gap-3 py-1.5">
      <Icon
        aria-hidden="true"
        className="text-base-content/60 h-4 w-4 shrink-0 self-center"
      />
      <span className="text-primary shrink-0 text-sm font-semibold group-hover:underline">
        {project.title}
      </span>
      <span className="text-base-content/50 min-w-0 flex-1 truncate text-sm">
        {project.description}
      </span>
    </a>
  );
};

export const SectionHeading: FC<{
  title: string;
  count: number;
  icon?: IconType;
}> = ({ title, count, icon: Icon = PiFolderOpen }) => (
  <div className="mb-6 flex items-center gap-4">
    <div className="bg-primary/10 text-primary flex h-10 w-10 items-center justify-center rounded-xl">
      <Icon className="h-5 w-5" />
    </div>
    <div>
      <p className="text-primary text-xs tracking-[0.2em] uppercase">
        {count} projects
      </p>
      <h2 className="text-xl">{title}</h2>
    </div>
  </div>
);
