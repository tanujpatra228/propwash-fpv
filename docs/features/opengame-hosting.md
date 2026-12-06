# Feature: OpenGame Hosting

Status: In progress
Phase: 9
Branch: `feat/opengame-hosting`
Last updated: 2026-12-06

## Summary

The game can also be hosted on OpenGame (opengame.io), which serves only static files. There the online features (live rooms, the online leaderboard, shared ghosts) have no server behind them, so the game says so and points players to the full online version, where they can play with their friends. Everything that works without a server keeps working.

## Player experience

- On OpenGame, choosing **Race friends** or **Leaderboard** opens a short notice instead of a failed connection: "Online play is in the full version. Live rooms with your friends, the online leaderboard and shared ghosts need the full online version. You can play it with your friends at this link." Two buttons: **Open the full version** and **Keep playing**.
- **Open the full version** goes through OpenGame's own link confirmation (the page shows the address and the player chooses to open it or keep playing). The game never opens a window by itself, which OpenGame's frame does not allow.
- If the page cannot open links (for example in a preview that does not offer it), the notice shows the address as text so the player can copy it.
- A new best lap is not queued for upload there, and the game does not ask for a name for a leaderboard that is not reachable.
- Free flight, time trial, training, the hangar, battery challenge, maps, solo play against bots, and the whole HUD, sound and camera set work as on the main site.
- On the main site nothing changes: the notice never shows and the OpenGame code is never loaded.

## How the game knows

`core/hosting.ts`: the page address ends in `opengame.gg`, the domain every OpenGame game and private preview runs on. Nothing else is guessed.

## Technical design

- `config.ts` `OPENGAME`: the host suffix and the address of the full online version.
- `core/hosting.ts`: pure `isOpenGameHost(hostname)` and `IS_ON_OPENGAME` (read once at start-up).
- `net/opengame.ts`: loads `@opengamehq/sdk` only when hosted (a separate chunk, never fetched on the main site), calls `og.init()` at start-up and `og.ready()` once the menu is up, and `openFullVersion()` which calls `og.openLink` straight from the player's click (OpenGame requires that), after checking the page offers `external-links`.
- `ui/online-notice.ts`: the notice, built on the existing choice dialog.
- `game/live-controller.ts` (`open`) and `game/online-ui.ts` (`openLeaderboard`, `reportBestLap`, `flush`) check `IS_ON_OPENGAME` first.
- The SDK talks only to the OpenGame page around the game and to `api.opengame.gg`. It stores nothing about the player and the game asks for no account, so it stays inside the platform's rules (no accounts, ads or tracking).
- Dependency: `@opengamehq/sdk` 0.5.1 (logged in `dependencies.md`).

## Free-plan note

No new Cloudflare usage. On OpenGame the game makes no calls to the online server at all.

## Edge cases

- The SDK fails to load or `og.init()` is slow: the game never waits for it. Only the link button depends on it, and it falls back to showing the address.
- A player on OpenGame opens an invite link (`?room=CODE`): the same notice shows.
- The address of the full version is in `config.ts`. If it changes (for example to a custom domain) change it in one place.

## Acceptance criteria

- [ ] Hosted on OpenGame, Race friends and Leaderboard show the notice and nothing else (no network call, no error screen).
- [ ] The Open button asks the OpenGame page to open the full version's address, from the click.
- [ ] If links cannot be opened, the address is shown instead.
- [ ] No leaderboard upload and no name prompt after a best lap on OpenGame.
- [ ] On the main site the SDK chunk is never requested and behaviour is unchanged.
- [ ] The notice never names a hosting or infrastructure service.

## Test cases

| # | Steps | Expected result | Type |
|---|---|---|---|
| 1 | `isOpenGameHost` with the game's frame, a preview, other hosts, look-alikes | True only for `opengame.gg` and its subdomains | Unit |
| 2 | The notice texts and the config address | No service or hosting vendor is named; the address is https | Unit |
| 3 | `openFullVersion` with a fake SDK: opens, cancelled, error, no capability | Opens through `og.openLink`; cancelled does nothing; error or missing capability reports unavailable | Unit |
| 4 | Browser with the page served from an `opengame.gg` look-alike host name | Notice shows for Race friends and Leaderboard; the SDK chunk loads | Manual |
| 5 | Browser on a normal host | Race friends and Leaderboard behave as before; no SDK request | Manual |

## Verification and known gaps

- Verified: 624 tests (host detection and look-alikes, the notice texts name no service, the link module with a fake SDK: loads once, opens from the click in the same turn, cancel versus error, no capability, SDK failing to load). Built the game and served it from a host named like an OpenGame game (`*.opengame.gg`, mapped to the local machine): Race friends and Leaderboard show the notice, the game made 0 calls to the online server, Open falls back to showing the address when the page does not offer links (as it does outside OpenGame's frame), no console errors. On a normal host: the lobby opens as before and the SDK chunk (53 KB, separate) is never requested.
- Not verified: the real OpenGame frame. The confirmation that OpenGame's page shows before opening the link, and the `external-links` capability, can only be seen on OpenGame itself (a private preview shows it), so check it on the first preview.
- The address of the full version contains the hosting provider's domain; it is only shown if the page cannot open links (the page's own confirmation shows it anyway). A custom domain would hide it.

## Out of scope

- A custom domain for the full version, deploying to OpenGame itself (done separately by the owner, with approval), pausing the game from `og.onPause`, the OpenGame player's name and avatar.

## Changelog

- 2026-12-06: Created.
