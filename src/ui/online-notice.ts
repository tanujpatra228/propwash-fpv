import { OPENGAME } from '../config';
import { openFullVersion } from '../net/opengame';
import { ChoiceDialog } from './choice-dialog';

let notice: ChoiceDialog<'open' | 'keep'> | null = null;
let fallback: ChoiceDialog<'close'> | null = null;

/**
 * On OpenGame there is no online server, so the online screens show this instead: what is missing, and a button that
 * opens the full online version (through the OpenGame page, which asks the player first). `onDone` runs when the
 * player is finished with it, so the caller can give the game its controls back.
 */
export function showOnlineNotice(onDone: () => void): void {
  notice ??= new ChoiceDialog();
  notice.show(
    OPENGAME.noticeTitle,
    OPENGAME.noticeBody,
    [
      { id: 'open', label: OPENGAME.openLabel, isPrimary: true },
      { id: 'keep', label: OPENGAME.keepLabel },
    ],
    (choice) => {
      if (choice === 'keep') {
        onDone();
        return;
      }
      // Straight from the click: the page only opens a link that comes from one.
      void openFullVersion().then((outcome) => {
        if (outcome === 'unavailable') showAddress(onDone);
        else onDone();
      });
    },
  );
}

/** When the page cannot open links: show the address so the player can copy it. */
function showAddress(onDone: () => void): void {
  fallback ??= new ChoiceDialog();
  fallback.show(OPENGAME.noticeTitle, `${OPENGAME.fallbackBody} ${OPENGAME.fullVersionUrl}`, [{ id: 'close', label: OPENGAME.keepLabel, isPrimary: true }], onDone);
}
