import { OPENGAME } from '../config';

/** True for the domain every OpenGame game and private preview runs on, or one of its subdomains. Pure. */
export function isOpenGameHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return host === OPENGAME.hostSuffix || host.endsWith(`.${OPENGAME.hostSuffix}`);
}

/** Read once at start-up. `globalThis` so the same file also compiles for the server, which has no window. */
export const IS_ON_OPENGAME = isOpenGameHost((globalThis as { location?: { hostname: string } }).location?.hostname ?? '');
