import { describe, expect, it, vi } from 'vitest';
import { OPENGAME } from '../config';
import { OpenGameLink, type OpenGamePage } from './opengame';

function fakePage(over: Partial<OpenGamePage> = {}): OpenGamePage & { openLink: ReturnType<typeof vi.fn>; init: ReturnType<typeof vi.fn>; ready: ReturnType<typeof vi.fn> } {
  return {
    capabilities: ['external-links'],
    init: vi.fn(async () => ({})),
    ready: vi.fn(),
    openLink: vi.fn(async () => ({ ok: true })),
    ...over,
  } as never;
}

describe('OpenGameLink off OpenGame', () => {
  it('never loads the SDK and can never open anything', async () => {
    const load = vi.fn();
    const link = new OpenGameLink(false, load);
    await link.init();
    link.ready();
    expect(load).not.toHaveBeenCalled();
    expect(await link.open(OPENGAME.fullVersionUrl)).toBe('unavailable');
  });
});

describe('OpenGameLink on OpenGame', () => {
  it('loads and starts the SDK once, and tells the page the menu is up once', async () => {
    const page = fakePage();
    const load = vi.fn(async () => page);
    const link = new OpenGameLink(true, load);
    await link.init();
    await link.init();
    link.ready();
    link.ready();
    expect(load).toHaveBeenCalledTimes(1);
    expect(page.init).toHaveBeenCalledTimes(1);
    expect(page.ready).toHaveBeenCalledTimes(1);
  });
  it('asks the page to open the address in the same turn as the click, before any await', async () => {
    const page = fakePage();
    const link = new OpenGameLink(true, async () => page);
    await link.init();
    const pending = link.open(OPENGAME.fullVersionUrl);
    expect(page.openLink).toHaveBeenCalledWith(OPENGAME.fullVersionUrl); // already called, synchronously
    expect(await pending).toBe('opened');
  });
  it('reports a cancel as cancelled, and any other failure as unavailable', async () => {
    const page = fakePage();
    const link = new OpenGameLink(true, async () => page);
    await link.init();
    page.openLink.mockResolvedValueOnce({ ok: false, error: 'cancelled' });
    expect(await link.open('https://example.com')).toBe('cancelled');
    page.openLink.mockResolvedValueOnce({ ok: false, error: 'invalid_request' });
    expect(await link.open('https://example.com')).toBe('unavailable');
    page.openLink.mockRejectedValueOnce(new Error('boom'));
    expect(await link.open('https://example.com')).toBe('unavailable');
    page.openLink.mockImplementationOnce(() => {
      throw new Error('sync boom');
    });
    expect(await link.open('https://example.com')).toBe('unavailable');
  });
  it('does not even try when the page does not offer links', async () => {
    const page = fakePage({ capabilities: ['identity'] });
    const link = new OpenGameLink(true, async () => page);
    await link.init();
    expect(await link.open('https://example.com')).toBe('unavailable');
    expect(page.openLink).not.toHaveBeenCalled();
  });
  it('never throws or waits when the SDK cannot be loaded or started', async () => {
    const broken = new OpenGameLink(true, async () => {
      throw new Error('chunk failed');
    });
    await expect(broken.init()).resolves.toBeUndefined();
    expect(await broken.open('https://example.com')).toBe('unavailable');
    broken.ready();
    const slow = new OpenGameLink(true, async () => fakePage({ init: vi.fn(async () => Promise.reject(new Error('no page'))) }));
    await expect(slow.init()).resolves.toBeUndefined();
    expect(await slow.open('https://example.com')).toBe('unavailable');
  });
});
