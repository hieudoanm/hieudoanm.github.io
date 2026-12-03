import type { FC } from 'react';
import { PiFolderOpen, PiGithubLogo, PiGlobe } from 'react-icons/pi';
import type { Project } from './data';

const repoName = (url: string): string =>
  url.split('/').filter(Boolean).pop() ?? '';

const ciBadge = (repo: string): string =>
  `https://github.com/hieudoanm/${repoName(repo)}/actions/workflows/ci.yaml/badge.svg?branch=master&event=push&style=flat`;

const ciRuns = (repo: string): string =>
  `https://github.com/hieudoanm/${repoName(repo)}/actions?query=branch%3Amaster`;

const licenseBadge = (repo: string): string =>
  `https://img.shields.io/github/license/hieudoanm/${repoName(repo)}?style=flat`;

const cardClass =
  'border-base-content/15 bg-base-200/40 hover:border-primary/50 group flex flex-col overflow-hidden rounded-2xl border transition-colors';

export const ProjectCard: FC<{ project: Project }> = ({ project }) => (
  <article className={cardClass}>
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
      <h3 className="flex items-center gap-2 text-lg">
        <span aria-hidden="true">{project.emoji}</span>
        {project.title}
      </h3>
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
      <p className="text-base-content/70 flex-1 text-sm leading-relaxed">
        {project.description}
      </p>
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
    </div>
  </article>
);

export const SectionHeading: FC<{ title: string; count: number }> = ({
  title,
  count,
}) => (
  <div className="mb-6 flex items-center gap-4">
    <div className="bg-primary/10 text-primary flex h-10 w-10 items-center justify-center rounded-xl">
      <PiFolderOpen className="h-5 w-5" />
    </div>
    <div>
      <p className="text-primary text-xs tracking-[0.2em] uppercase">
        {count} projects
      </p>
      <h2 className="text-xl">{title}</h2>
    </div>
  </div>
);
