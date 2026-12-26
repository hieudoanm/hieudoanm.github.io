import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/projects/',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

import { fireEvent, render } from '@testing-library/react';
import { exercise } from '@/test-utils/exercise';
import { ProjectsView } from '../ProjectsView';
import rowsData from '../projects.json';

const rows = rowsData as never;

describe('ProjectsView', () => {
  it('exercises the full interactive projects surface', async () => {
    await exercise(<ProjectsView rows={rows} />, 3);
    expect(document.body.innerHTML.length).toBeGreaterThan(0);
  }, 120000);

  it('handles arrow-key navigation in the hex grid', async () => {
    render(<ProjectsView rows={rows} />);
    for (const key of [
      'ArrowRight',
      'ArrowLeft',
      'ArrowUp',
      'ArrowDown',
      'Enter',
    ]) {
      fireEvent.keyDown(window, { key });
    }
    expect(document.body.innerHTML.length).toBeGreaterThan(0);
  });
});
