'use client';

import type { FC } from 'react';
import { useMemo, useState } from 'react';
import { PiMagnifyingGlass } from 'react-icons/pi';
import { PROJECTS, PROJECT_SECTIONS, type ProjectSection } from './data';
import { ProjectCard, SectionHeading } from './ProjectCard';

type SectionFilter = 'All' | ProjectSection;

const FILTERS: SectionFilter[] = ['All', ...PROJECT_SECTIONS];

const matchesQuery = (title: string, description: string, q: string): boolean =>
  !q || `${title} ${description}`.toLowerCase().includes(q.toLowerCase());

const FilterTabs: FC<{
  value: SectionFilter;
  counts: Record<SectionFilter, number>;
  onChange: (section: SectionFilter) => void;
}> = ({ value, counts, onChange }) => (
  <div role="tablist" className="tabs tabs-box w-full flex-wrap">
    {FILTERS.map((filter) => (
      <button
        key={filter}
        type="button"
        role="tab"
        aria-selected={value === filter}
        className={`tab ${value === filter ? 'tab-active' : ''}`}
        onClick={() => onChange(filter)}>
        {filter} ({counts[filter]})
      </button>
    ))}
  </div>
);

export const ProjectsView: FC = () => {
  const [query, setQuery] = useState('');
  const [section, setSection] = useState<SectionFilter>('All');

  const filtered = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          (section === 'All' || p.section === section) &&
          matchesQuery(p.title, p.description, query)
      ),
    [query, section]
  );

  const counts = useMemo(() => {
    const matching = PROJECTS.filter((p) =>
      matchesQuery(p.title, p.description, query)
    );
    const base = {
      All: matching.length,
      ...Object.fromEntries(PROJECT_SECTIONS.map((s) => [s, 0])),
    } as Record<SectionFilter, number>;
    for (const p of matching) base[p.section] += 1;
    return base;
  }, [query]);

  const visibleSections = PROJECT_SECTIONS.filter(
    (s) => section === 'All' || section === s
  );

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <header className="flex flex-col items-center py-14 text-center">
        <span className="badge badge-primary mb-6 rounded-full">Portfolio</span>
        <h1 className="mb-4 text-4xl md:text-5xl">Projects</h1>
        <p className="text-base-content/80 max-w-2xl text-sm leading-relaxed">
          {PROJECTS.length} public projects — data science, applications,
          showcase pieces, and companion apps. Source on{' '}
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

      <div className="mb-10 flex w-full max-w-3xl flex-col items-center gap-4">
        <label className="input input-bordered flex w-full items-center gap-2">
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
        <FilterTabs value={section} counts={counts} onChange={setSection} />
      </div>

      {filtered.length === 0 ? (
        <p className="text-base-content/60 py-16 text-center text-sm">
          No projects match “{query}”.
        </p>
      ) : (
        visibleSections.map((s) => {
          const projects = filtered.filter((p) => p.section === s);
          if (projects.length === 0) return null;
          return (
            <section key={s} className="py-8 first:pt-0">
              <SectionHeading title={s} count={projects.length} />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
};

ProjectsView.displayName = 'ProjectsView';
