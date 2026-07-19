import type { Metadata } from 'next';
import type { FC } from 'react';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ProjectsView } from '@/components/routes/projects/ProjectsView';
import type { ProjectRow } from '@/components/routes/projects/data';

export const metadata: Metadata = {
  title: 'Projects — Hieu Doan',
  description:
    'All public projects by Hieu Doan — companions, data science, developer tools, showcase pieces, and utilities.',
  openGraph: {
    title: 'Projects — Hieu Doan',
    description:
      'All public projects by Hieu Doan — companions, data science, developer tools, showcase pieces, and utilities.',
    url: '/projects',
  },
};

const loadProjectRows = (): ProjectRow[] => {
  const file = path.join(
    process.cwd(),
    'src/components/routes/projects/projects.json'
  );
  return JSON.parse(readFileSync(file, 'utf8')) as ProjectRow[];
};

const ProjectsPage: FC = () => <ProjectsView rows={loadProjectRows()} />;

export default ProjectsPage;
