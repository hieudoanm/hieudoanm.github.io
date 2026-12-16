import type { Metadata } from 'next';
import type { FC } from 'react';
import { ResumeView } from '@/components/routes/resume/ResumeView';

export const metadata: Metadata = {
  title: 'Hieu Doan — Resume',
  description:
    'Hieu Doan — senior software engineer with 10+ years of experience building web and desktop products.',
  openGraph: {
    title: 'Hieu Doan — Resume',
    description:
      'Hieu Doan — senior software engineer with 10+ years of experience building web and desktop products.',
    url: '/',
  },
};

const HomePage: FC = () => <ResumeView />;

export default HomePage;
