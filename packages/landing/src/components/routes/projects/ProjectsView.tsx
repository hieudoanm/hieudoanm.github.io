'use client';

import type { FC } from 'react';
import { useMemo, useState, useSyncExternalStore } from 'react';
import { PiBooks, PiMagnifyingGlass } from 'react-icons/pi';
import { PROJECT_ICONS, PROJECT_SECTIONS } from './data';
import type { Project, ProjectRow } from './data';
import { ProjectHexGrid } from './HexGrid';
import {
  FilterTabs,
  ViewToggle,
  type SectionFilter,
  type ViewMode,
} from './Controls';
import {
  ProjectCard,
  ProjectListItem,
  ProjectMinimalItem,
  SECTION_ICONS,
  SectionHeading,
} from './ProjectCard';

const VIEW_KEY = 'projects:view';
const VIEW_EVENT = 'projects:view-change';

const VIEW_MODES: readonly ViewMode[] = ['minimal', 'list', 'gallery', 'hex'];

const subscribeView = (onChange: () => void): (() => void) => {
  window.addEventListener('storage', onChange);
  window.addEventListener(VIEW_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(VIEW_EVENT, onChange);
  };
};

const getViewSnapshot = (): ViewMode => {
  const saved = localStorage.getItem(VIEW_KEY);
  return VIEW_MODES.includes(saved as ViewMode)
    ? (saved as ViewMode)
    : 'minimal';
};

const getViewServerSnapshot = (): ViewMode => 'minimal';

const matchesQuery = (title: string, description: string, q: string): boolean =>
  !q || `${title} ${description}`.toLowerCase().includes(q.toLowerCase());

export const ProjectsView: FC<{ rows: ProjectRow[] }> = ({ rows }) => {
  const projects = useMemo<Project[]>(
    () =>
      rows.map((row) => ({ ...row, icon: PROJECT_ICONS[row.slug] ?? PiBooks })),
    [rows]
  );
  const [query, setQuery] = useState('');
  const [section, setSection] = useState<SectionFilter>('All');
  const view = useSyncExternalStore(
    subscribeView,
    getViewSnapshot,
    getViewServerSnapshot
  );

  const changeView = (mode: ViewMode): void => {
    localStorage.setItem(VIEW_KEY, mode);
    window.dispatchEvent(new Event(VIEW_EVENT));
  };

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (section === 'All' || p.section === section) &&
          matchesQuery(p.title, p.description, query)
      ),
    [projects, query, section]
  );

  const counts = useMemo(() => {
    const matching = projects.filter((p) =>
      matchesQuery(p.title, p.description, query)
    );
    const base = {
      All: matching.length,
      ...Object.fromEntries(PROJECT_SECTIONS.map((s) => [s, 0])),
    } as Record<SectionFilter, number>;
    for (const p of matching) base[p.section] += 1;
    return base;
  }, [projects, query]);

  const visibleSections = PROJECT_SECTIONS.filter(
    (s) => section === 'All' || section === s
  );

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <header className="flex flex-col items-center py-14 text-center">
        <span className="badge badge-primary mb-6 rounded-full">Portfolio</span>
        <h1 className="mb-4 text-4xl md:text-5xl">Projects</h1>
        <p className="text-base-content/80 max-w-2xl text-sm leading-relaxed">
          {projects.length} public projects — companions, research, developer
          tools, simulations, games, self-hosted apps, and utilities. Source on{' '}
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

      <div className="mb-10 flex w-full flex-col items-center gap-4">
        <div className="flex w-full items-center gap-3">
          <label className="input input-bordered flex grow items-center gap-2">
            <PiMagnifyingGlass className="text-base-content/50 h-4 w-4" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects…"
              aria-label="Search projects"
              className="grow"
            />
          </label>
          <ViewToggle value={view} onChange={changeView} />
        </div>
        {view !== 'hex' && (
          <FilterTabs value={section} counts={counts} onChange={setSection} />
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="text-base-content/60 py-16 text-center text-sm">
          No projects match “{query}”.
        </p>
      ) : view === 'hex' ? (
        <ProjectHexGrid projects={filtered} />
      ) : (
        visibleSections.map((s) => {
          const projects = filtered.filter((p) => p.section === s);
          if (projects.length === 0) return null;
          return (
            <section key={s} className="py-8 first:pt-0">
              <SectionHeading
                title={s}
                count={projects.length}
                icon={SECTION_ICONS[s]}
              />
              {view === 'gallery' ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {projects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              ) : view === 'list' ? (
                <div className="flex flex-col gap-4">
                  {projects.map((project) => (
                    <ProjectListItem key={project.slug} project={project} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col">
                  {projects.map((project) => (
                    <ProjectMinimalItem key={project.slug} project={project} />
                  ))}
                </div>
              )}
            </section>
          );
        })
      )}
    </div>
  );
};

ProjectsView.displayName = 'ProjectsView';
