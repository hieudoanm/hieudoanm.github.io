import { fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

let mockPathname: string | null = '/';
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => mockPathname,
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  mockPathname = '/';
});

describe('template transitions', () => {
  it('removes the animation class on animationend', async () => {
    const mod = await import('../template');
    const { container } = render(
      <mod.default>
        <div>child</div>
      </mod.default>
    );
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.classList.contains('animate-page-in')).toBe(true);
    fireEvent(wrapper, new Event('animationend'));
    expect(wrapper.classList.contains('animate-page-in')).toBe(false);
  });

  it('keeps state consistent when the class is already gone on animationend', async () => {
    const mod = await import('../template');
    const { container } = render(
      <mod.default>
        <div>child</div>
      </mod.default>
    );
    const wrapper = container.firstElementChild as HTMLElement;
    wrapper.classList.remove('animate-page-in');
    fireEvent(wrapper, new Event('animationend'));
    expect(wrapper.classList.contains('animate-page-in')).toBe(false);
  });

  it('detaches the animationend listener on unmount', async () => {
    const mod = await import('../template');
    const { container, unmount } = render(
      <mod.default>
        <div>child</div>
      </mod.default>
    );
    const wrapper = container.firstElementChild as HTMLElement;
    unmount();
    fireEvent(wrapper, new Event('animationend'));
    expect(wrapper.classList.contains('animate-page-in')).toBe(true);
  });
});

describe('useSWRegister branches', () => {
  const stubServiceWorker = (sw: unknown): void => {
    Object.defineProperty(navigator, 'serviceWorker', {
      value: sw,
      configurable: true,
      writable: true,
    });
  };

  it('does nothing when service workers are unsupported', async () => {
    const { useSWRegister } = await import('@/hooks/useSWRegister');
    renderHook(() => useSWRegister());
    expect('serviceWorker' in navigator).toBe(false);
  });

  it('registers /sw.js outside development', async () => {
    const register = vi.fn().mockResolvedValue({ scope: '/' });
    stubServiceWorker({ register });
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const { useSWRegister } = await import('@/hooks/useSWRegister');
    renderHook(() => useSWRegister());
    await waitFor(() => expect(register).toHaveBeenCalledWith('/sw.js'));
    await waitFor(() =>
      expect(log).toHaveBeenCalledWith('[SW] registered', '/')
    );
  });

  it('warns when registration fails', async () => {
    const register = vi.fn().mockRejectedValue(new Error('denied'));
    stubServiceWorker({ register });
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { useSWRegister } = await import('@/hooks/useSWRegister');
    renderHook(() => useSWRegister());
    await waitFor(() =>
      expect(warn).toHaveBeenCalledWith(
        '[SW] registration failed',
        expect.any(Error)
      )
    );
  });

  it('unregisters workers and clears caches in development', async () => {
    vi.stubEnv('NODE_ENV', 'development');
    const unregister = vi.fn();
    stubServiceWorker({
      getRegistrations: vi
        .fn()
        .mockResolvedValue([{ unregister, scope: '/old' }]),
    });
    const del = vi.fn().mockResolvedValue(true);
    vi.stubGlobal('caches', { keys: vi.fn().mockResolvedValue(['v1']), delete: del });
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const { useSWRegister } = await import('@/hooks/useSWRegister');
    renderHook(() => useSWRegister());
    await waitFor(() => expect(unregister).toHaveBeenCalled());
    await waitFor(() => expect(del).toHaveBeenCalledWith('v1'));
    await waitFor(() =>
      expect(log).toHaveBeenCalledWith('[SW] unregistered', '/old')
    );
    vi.unstubAllGlobals();
  });
});

describe('Breadcrumb branches', () => {
  it('renders only the home crumb at the root', async () => {
    mockPathname = '/';
    const { Breadcrumb } = await import('@/components/organisms/layout/Breadcrumb');
    const { container } = render(<Breadcrumb />);
    expect(container.querySelectorAll('a').length).toBe(1);
    expect(screen.getByText('Home')).toBeTruthy();
  });

  it('links intermediate segments and leaves the last one plain', async () => {
    mockPathname = '/docs/getting-started';
    const { Breadcrumb } = await import('@/components/organisms/layout/Breadcrumb');
    const { container } = render(<Breadcrumb />);
    const links = container.querySelectorAll('a');
    expect(links.length).toBe(2);
    expect(screen.getByText('Getting Started').tagName).toBe('SPAN');
    expect(screen.getByText('Docs').closest('a')?.getAttribute('href')).toBe(
      '/docs'
    );
  });

  it('uses label overrides for known segments', async () => {
    mockPathname = '/md/guide';
    const { Breadcrumb } = await import('@/components/organisms/layout/Breadcrumb');
    render(<Breadcrumb />);
    expect(screen.getByText('Markdown')).toBeTruthy();
  });

  it('falls back to home when the pathname is nullish', async () => {
    mockPathname = null;
    const { Breadcrumb } = await import('@/components/organisms/layout/Breadcrumb');
    render(<Breadcrumb />);
    expect(screen.getByText('Home')).toBeTruthy();
  });
});

describe('error pages branches', () => {
  it('error page uses the provided error message', async () => {
    const mod = await import('../error');
    render(<mod.default error={new Error('boom')} reset={() => {}} />);
    expect(screen.getByText('boom')).toBeTruthy();
  });

  it('error page falls back when the message is missing', async () => {
    const mod = await import('../error');
    render(
      <mod.default error={{ message: undefined } as unknown as Error} reset={() => {}} />
    );
    expect(screen.getByText('Internal server error')).toBeTruthy();
  });

  it('global error falls back when the message is missing', async () => {
    const mod = await import('../global-error');
    render(
      <mod.default error={{ message: undefined } as unknown as Error} reset={() => {}} />
    );
    expect(screen.getByText('Internal server error')).toBeTruthy();
  });
});

describe('ErrorTemplate branches', () => {
  it('renders the not-found copy and 404 badge for 404 errors', async () => {
    const { ErrorTemplate } = await import('@/components/templates/shared/ErrorTemplate');
    render(
      <ErrorTemplate error={{ code: 404, message: 'missing' }} messages={['gone']} />
    );
    expect(screen.getByText('Page not found')).toBeTruthy();
    expect(screen.getAllByText('404').length).toBe(2);
  });

  it('renders the generic copy and error badge for server errors', async () => {
    const { ErrorTemplate } = await import('@/components/templates/shared/ErrorTemplate');
    render(
      <ErrorTemplate error={{ code: 500, message: 'oops' }} messages={['flavour']} />
    );
    expect(screen.getByText('Something went wrong')).toBeTruthy();
    await waitFor(() => expect(screen.getByText('flavour')).toBeTruthy());
  });

  it('shows no flavour message when messages are empty', async () => {
    const { ErrorTemplate } = await import('@/components/templates/shared/ErrorTemplate');
    const { container } = render(
      <ErrorTemplate error={{ code: 500, message: 'oops' }} messages={[]} />
    );
    await waitFor(() =>
      expect(container.querySelectorAll('p').length).toBeGreaterThan(0)
    );
    expect(screen.queryByText('gone')).toBeNull();
  });

  it('navigates back on Backspace and ArrowLeft but not other keys', async () => {
    const back = vi.spyOn(window.history, 'back').mockImplementation(() => {});
    const { ErrorTemplate } = await import('@/components/templates/shared/ErrorTemplate');
    render(
      <ErrorTemplate error={{ code: 500, message: 'oops' }} messages={['x']} />
    );
    fireEvent.keyDown(window, { key: 'Backspace' });
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(back).toHaveBeenCalledTimes(2);
  });

  it('goes back when the button is clicked', async () => {
    const back = vi.spyOn(window.history, 'back').mockImplementation(() => {});
    const { ErrorTemplate } = await import('@/components/templates/shared/ErrorTemplate');
    render(
      <ErrorTemplate error={{ code: 500, message: 'oops' }} messages={['x']} />
    );
    fireEvent.click(screen.getByText('Go back'));
    expect(back).toHaveBeenCalledTimes(1);
  });
});
