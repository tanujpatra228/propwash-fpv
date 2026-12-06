import { describe, expect, it } from 'vitest';
import { OPENGAME } from '../config';
import { isOpenGameHost } from './hosting';

describe('isOpenGameHost', () => {
  it('is true for OpenGame games, previews and the bare domain, in any case', () => {
    expect(isOpenGameHost('k3v9q2m7x4ab.opengame.gg')).toBe(true);
    expect(isOpenGameHost('p-abc123.opengame.gg')).toBe(true);
    expect(isOpenGameHost('opengame.gg')).toBe(true);
    expect(isOpenGameHost('K3V9.OpenGame.GG')).toBe(true);
  });
  it('is false for everything else, including look-alikes', () => {
    for (const host of ['', 'localhost', 'opengame.io', 'www.opengame.io', 'evilopengame.gg', 'opengame.gg.evil.example', 'notopengame.gg', 'propwash-fpv.tanujpatra228.workers.dev']) {
      expect(isOpenGameHost(host)).toBe(false);
    }
  });
  it('the notice never names a hosting or infrastructure service and points to an https address', () => {
    const text = `${OPENGAME.noticeTitle} ${OPENGAME.noticeBody} ${OPENGAME.openLabel} ${OPENGAME.keepLabel} ${OPENGAME.fallbackBody}`.toLowerCase();
    for (const word of ['cloudflare', 'worker', 'durable', 'wrangler', 'vercel', 'netlify', 'aws', 'firebase']) expect(text).not.toContain(word);
    expect(OPENGAME.fullVersionUrl.startsWith('https://')).toBe(true);
  });
});
