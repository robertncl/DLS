repo: robertncl/DLS
branch: master (v6.0.1, PR #16)
path: design-system

## Last sync
date: 2026-12-24
commit: 42d7348

### Updated in this sync
- Covers v6.0.0 (PR #15, one system for web and mobile) and v6.0.1 (PR #16, component fixes).
- Tokens: added `--acme-control-sm/md/lg` and `--acme-touch-target` (new *size* family) and `--acme-gutter`. Nothing else changed value. `tokens.css` was recompiled to match. `--acme-hit-min`, `--acme-input-text`, `--acme-safe-top/-bottom`, touch density (coarse pointers or `.acme-touch`) and the gutter's 24px and 32px steps live in `components/bundle.css`.
- `components/bundle.css` rebuilt from v6.0.1 `acme.css`, with the deviations below re-applied.
- New components: `Tabbar`, `List`, `Sheet`.
- `Button`: `block`, `iconOnly`, `busy`, `href`. `Card`: `href`. `Table`: checkbox column (`selected`, `onSelect`, `rowId`, `rowLabel`); the caption now uses `.acme-visually-hidden`. `Topbar`: `back` and `title` for pushed screens.
- `Modal` is a real `<dialog>` opened with `showModal()`, sharing `overlay/useDialog.jsx` with `Sheet`; `static` draws either one in place. This also fixes initial focus, which landed on the close button instead of the first field or Cancel.
- Docs: README *Web and mobile* section; new cards `platforms-mobile.html` and `platforms-density.html`; radius, elevation and motion cards touched up; card viewports corrected where content was cut off.
- `templates/catalog-app/`: works at phone width (tab bar, order list, one-column product page, bottom sheet confirm).

## Sync history
- 2026-12-24 — synced to master@42d7348 (PRs #15 and #16, v6.0.1): web and mobile, touch density, tab bar, list, bottom sheet.
- 2026-11-10 — synced to master@b56be90 (PR #14, v5.1.0): accessibility fixes upstreamed; no token changes.
- 2026-11-06 — synced to master@d1665db (PR #12): Graphite + ink primary + Blue interaction v5. Includes PR #11 (self-hosted Inter) in passing.
- 2026-10-19 — synced to PR #10 (a811be5): Stone + Signal Red v4. Skipped the intermediate Slate + Cobalt v3 (cbec176) entirely.
- 2026-09-01T11:36 — Clay 600–900 deepened; Oat re-cut across stops 100–950; Brick 300–600 re-cut; semantic remaps.
- 2026-08 — pulled upstream back from the monochrome (Graphite/Red/Blueprint) experiment to the warm-paper Oat + Clay + Brick + Sky system.

## Screen map
| Screen / file | Built from |
| --- | --- |
| tokens.json (→ tokens.css) | design-system/tokens/tokens.json, design-system/tokens/acme.css (tokens section), design-system/tokens/fonts.css |
| components/bundle.css | design-system/tokens/acme.css (everything but tokens) |
| components/<group>/*.jsx → components/bundle.js, components/<Comp>/*.d.ts + README.md + preview.html | design-system/components/*.md |
| guidelines/*.html (specimen cards) | design-system/foundations/*.md, design-system/brand/*.md |
| templates/catalog-app/ | design-system/patterns/*.md, previews/src/*.html |
| README.md | design-system/README.md, brand/identity.md, brand/voice-and-tone.md, foundations/*.md |

## Local deviations (intentional, do not overwrite on sync)
- Motion tokens carry `/* @kind other */` annotations for this project's compiler.
- `.acme-slide--dark` applies per-element red-300 overrides (kicker, list marker, section numeral) instead of upstream's `--acme-color-accent` re-declaration, which registered as a ghost token here.
- Tokens live in `tokens.json` (list format the design-system page reads), not DTCG.
- Tokens the repo does not define in CSS, kept and re-pointed: `color-mark` (wordmark fill, red-600 — the repo hard-codes red-600 in `.acme-wordmark__mark`), `scrim` (Graphite 950 at 45% — the repo's inline `rgb(11 13 16 / 0.45)`, named). Wordmark `onDark` lifts the mark to red-500, matching the repo's dark-slide pin.
- Components: Badge explicit `neutral` variant; Wordmark `onDark` prop; Modal and Sheet `static` prop for canvases; Sheet's handle and title really drag it closed on phones, which the repo describes but does not implement.
- Catalog template built on `.acme-*` classes (opaque app bar, no glass, no pills on buttons, no press scaling).
- Fonts: self-hosted under `fonts/` (OFL): Inter 400–700 as in the repo, plus JetBrains Mono 400/600, which the repo names but does not ship.
- Upstreamed in v5.1.0 (no longer deviations): readable disabled states, the focus ring keeping the control's radius, status icons in Badge and Alert, Alert `role="alert"` for danger only, Field `aria-describedby`, Tabs roving tabindex and arrow keys, Modal initial focus, focus cycling and Esc, `.acme-btn--icon`.
- Dropped with earlier syncs (no longer apply): the Clay ramp re-cuts, the clay-900 chart takeaway, the dark theme and its warm/black shadows, Crimson and `danger-emphasis-active` (v5), the Styrene B / Tiempos Headline stand-ins (v5).
