import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('Google tracking permission', () => {
  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    Object.defineProperty(navigator, 'globalPrivacyControl', { value: false, configurable: true });
  });
  afterEach(() => vi.unstubAllGlobals());
  it('skips consent-required regions without a visitor choice', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(`h=${location.hostname}\nloc=DE\n`)));
    const { canTrack } = await import('../lib/consent');
    expect(await canTrack('analytics')).toBe(false);
    expect(await canTrack('advertising')).toBe(false);
  });
  it('skips tracking when the visitor region cannot be verified', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Unavailable')));
    const { canTrack } = await import('../lib/consent');
    expect(await canTrack('analytics')).toBe(false);
    expect(await canTrack('advertising')).toBe(false);
  });
  it('allows tracking outside consent-required regions', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(`h=${location.hostname}\nloc=AU\n`)));
    const { canTrack } = await import('../lib/consent');
    expect(await canTrack('analytics')).toBe(true);
    expect(await canTrack('advertising')).toBe(true);
  });
  it('respects the browser privacy opt-out everywhere', async () => {
    Object.defineProperty(navigator, 'globalPrivacyControl', { value: true, configurable: true });
    const { canTrack } = await import('../lib/consent');
    expect(await canTrack('analytics')).toBe(false);
    expect(await canTrack('advertising')).toBe(false);
  });
});