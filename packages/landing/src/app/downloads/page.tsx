import type { Metadata } from 'next';
import type { FC } from 'react';
import { DownloadsView } from '@/components/routes/downloads/DownloadsView';

export const metadata: Metadata = {
  title: 'Downloads — Hieu Doan',
  description:
    'All download links for Hieu Doan’s projects — CLI binaries, desktop apps, editor extensions, browser extensions, and ML models.',
  openGraph: {
    title: 'Downloads — Hieu Doan',
    description:
      'All download links for Hieu Doan’s projects — CLI binaries, desktop apps, editor extensions, browser extensions, and ML models.',
    url: '/downloads',
  },
};

const DownloadsPage: FC = () => <DownloadsView />;

export default DownloadsPage;
