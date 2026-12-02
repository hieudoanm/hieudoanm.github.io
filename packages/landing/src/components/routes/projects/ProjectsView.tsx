import type { FC } from 'react';
import { PiFolderOpen, PiGithubLogo, PiGlobe } from 'react-icons/pi';
import { PROJECTS, PROJECT_SECTIONS, type Project } from './data';

const cardClass =
  'border-base-content/15 bg-base-200/40 hover:border-primary/50 group flex flex-col overflow-hidden rounded-2xl border transition-colors';

const ProjectCard: FC<{ project: Project }> = ({ project }) => (
  <article className={cardClass}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={`/projects/${project.slug}.png`}
      alt={`${project.title} screenshot`}
      width={1280}
      height={640}
      loading="lazy"
      className="aspect-[2/1] w-full object-cover object-top"
    />
    <div className="flex flex-1 flex-col gap-3 p-5">
      <h3 className="flex items-center gap-2 text-lg">
        <span aria-hidden="true">{project.emoji}</span>
        {project.title}
      </h3>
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

const SectionHeading: FC<{ title: string; count: number }> = ({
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

export const ProjectsView: FC = () => (
  <div className="mx-auto w-full max-w-5xl px-6 py-10">
    <header className="flex flex-col items-center py-14 text-center">
      <span className="badge badge-primary mb-6 rounded-full">Portfolio</span>
      <h1 className="mb-4 text-4xl md:text-5xl">Projects</h1>
      <p className="text-base-content/80 max-w-2xl text-sm leading-relaxed">
        {PROJECTS.length} public projects — data science, applications, showcase
        pieces, and companion apps. Source on{' '}
        <a
          href="https://github.com/hieudoanm?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="text-primary hover:underline">
          GitHub
        </a>
        .
      </p>
    </header>

    {PROJECT_SECTIONS.map((section) => {
      const projects = PROJECTS.filter((p) => p.section === section);
      return (
        <section key={section} className="py-8 first:pt-0">
          <SectionHeading title={section} count={projects.length} />
          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      );
    })}
  </div>
);

ProjectsView.displayName = 'ProjectsView';
