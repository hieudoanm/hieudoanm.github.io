import type { Metadata } from 'next';
import type { FC } from 'react';
import { ProjectsView } from '@/components/routes/projects/ProjectsView';

export const metadata: Metadata = {
  title: 'Projects — Hieu Doan',
  description:
    'All public projects by Hieu Doan — data science, applications, showcase pieces, and companion apps.',
  openGraph: {
    title: 'Projects — Hieu Doan',
    description:
      'All public projects by Hieu Doan — data science, applications, showcase pieces, and companion apps.',
    url: '/projects',
  },
};

const ProjectsPage: FC = () => <ProjectsView />;

export default ProjectsPage;
