import { OPENGAME } from '../config';
import { IS_ON_OPENGAME } from '../core/hosting';

/** The part of the OpenGame SDK the game uses. The real `og` fits it; tests pass a fake. */
export interface OpenGamePage {
  readonly capabilities: readonly string[];
  init(): Promise<unknown>;
  ready(): void;
  openLink(url: string): Promise<{ ok: boolean; error?: string; reason?: string }>;
}

export type OpenOutcome = 'opened' | 'cancelled' | 'unavailable';

/**
 * The game's one door to the OpenGame page around it. The SDK is loaded only when the game runs on OpenGame (a separate
 * chunk the main site never requests), and nothing here ever throws or makes the game wait: if the page does not
 * answer, `open` simply says "unavailable".
 */
export class OpenGameLink {
  private page: OpenGamePage | null = null;
  private isReadySent = false;

  constructor(
    private readonly isHosted: boolean,
    private readonly load: () => Promise<OpenGamePage>,
  ) {}

  /** Starts the handshake with the page. Safe to call more than once; does nothing off OpenGame. */
  async init(): Promise<void> {
    if (!this.isHosted || this.page) return;
    try {
      const page = await this.load();
      await page.init();
      this.page = page;
    } catch {
      this.page = null;
    }
  }

  /** Tells the page the menu is up (once). */
  ready(): void {
    if (this.page && !this.isReadySent) {
      this.isReadySent = true;
      this.page.ready();
    }
  }

  /**
   * Asks the page to open an address. Call it straight from a click: OpenGame refuses a link that is not tied to one,
   * so the request must leave in the same turn, before any await.
   */
  open(url: string): Promise<OpenOutcome> {
    const page = this.page;
    if (!page?.capabilities.includes('external-links')) return Promise.resolve('unavailable');
    try {
      return page.openLink(url).then(
        (result): OpenOutcome => (result.ok ? 'opened' : result.error === 'cancelled' ? 'cancelled' : 'unavailable'),
        (): OpenOutcome => 'unavailable',
      );
    } catch {
      return Promise.resolve('unavailable');
    }
  }
}

export const openGame = new OpenGameLink(IS_ON_OPENGAME, async () => (await import('@opengamehq/sdk')).og);

/** Opens the full online version through the OpenGame page. */
export function openFullVersion(): Promise<OpenOutcome> {
  return openGame.open(OPENGAME.fullVersionUrl);
}
