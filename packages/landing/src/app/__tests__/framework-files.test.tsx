import { render, renderHook, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

describe('framework files', () => {
  it('robots emits crawler rules', async () => {
    const mod = await import('../robots');
    const robots = mod.default();
    expect(robots.rules).toBeDefined();
    const rules = Array.isArray(robots.rules) ? robots.rules : [robots.rules];
    expect(rules.length).toBeGreaterThan(0);
  });

  it('default page renders null', async () => {
    const mod = await import('../default');
    const { container } = render(<mod.default />);
    expect(container.innerHTML).toBe('');
  });

  it('forbidden renders 403', async () => {
    const mod = await import('../forbidden');
    render(<mod.default />);
    expect(document.body.textContent).toContain('403');
  });

  it('unauthorized renders 401', async () => {
    const mod = await import('../unauthorized');
    render(<mod.default />);
    expect(document.body.textContent).toContain('401');
  });

  it('template wraps children with transition', async () => {
    const mod = await import('../template');
    render(
      <mod.default>
        <div>child-content</div>
      </mod.default>
    );
    expect(screen.getByText('child-content')).toBeTruthy();
  });
});

describe('useSWRegister', () => {
  it('registers or unregisters service workers without crashing', async () => {
    const { useSWRegister } = await import('@/hooks/useSWRegister');
    const { result } = renderHook(() => useSWRegister());
    expect(result.current).toBeUndefined();
  });
});
