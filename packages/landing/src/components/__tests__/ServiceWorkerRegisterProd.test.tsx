import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

describe('ServiceWorkerRegister production', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('registers the service worker when production and supported', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    const register = vi.fn();
    Object.defineProperty(window.navigator, 'serviceWorker', {
      value: { register },
      configurable: true,
    });
    const mod = await import('../ServiceWorkerRegister');
    render(<mod.default />);
    expect(register).toHaveBeenCalled();
  });

  it('skips registration when unsupported', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    delete (window.navigator as { serviceWorker?: unknown }).serviceWorker;
    const mod = await import('../ServiceWorkerRegister');
    const { container } = render(<mod.default />);
    expect(container.innerHTML).toBe('');
  });
});
