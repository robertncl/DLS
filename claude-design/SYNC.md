# Claude Design mirror — sync record

`claude-design/` is a copy of the **ACME Corp Design System** as it lives in
Claude Design (the "Design System" artifact
<https://claude.ai/code/artifact/5d277dff-5eaa-4a79-a92c-691bac7f7c07>,
`project/` tree), kept in the repo next to the canonical
[`design-system/`](../design-system/) it was built from.

`design-system/` is still the source of truth. This folder holds what Claude Design
adds on top of it: React components (`components/`), the compiled
`components/bundle.css` + `bundle.js`, guideline specimen cards, the catalog-app
template, the token list format the Design System page edits, and JetBrains Mono.

## Last pull

| | |
| --- | --- |
| Pulled | 2026-12-24 |
| Artifact version | `1798115032-af64` |
| Artifact's own upstream sync | `master@42d7348` (v6.0.1, PRs #15 and #16), 2026-12-24 — see [github.md](github.md) |
| Repo at pull time | `master@42d7348` — no upstream drift to push back |

**Token drift: none.** All 136 `--acme-*` properties the two share resolve to the
same values as `design-system/tokens/acme.css`, and both define the same
`.acme-*` classes. The only differences are notation (`var()` font aliases,
hex-alpha vs `rgb()` shadows, `1rem` vs `var(--acme-space-4)` for the base
gutter) and the dark-slide accent, which is set per element here.
`--acme-color-mark` and `--acme-color-scrim` exist only here. All of these are
recorded under *Local deviations* in [github.md](github.md) or are pure notation.

This pull brought the mirror from v5.0.0 to v6.0.1: the control-size and gutter
tokens, touch density and window classes, the new `Tabbar`, `List` and `Sheet`
components, `Modal` as a real `<dialog>`, new props on `Button`, `Card`, `Table`
and `Topbar`, two platform guideline cards, and a catalog template that works at
phone width.

## What was copied

Verbatim from the artifact: `README.md`, `github.md`, `design-system.json`,
`tokens.json`, `tokens.css`, `components/**`, `guidelines/**`, `templates/**`, `fonts/**`,
`assets/Fonts/**`.

`tokens.css` is copied too. [compile-tokens.py](compile-tokens.py) reproduces it
byte for byte from `tokens.json`, which checks that the artifact's stored compile
is not stale (it was, before 2026-11-08).

Left out on purpose:

- `archived/` — the pre-migration v2 snapshot, superseded.
- `_ds_manifest.json` — card index the app generates from the `@dsCard` markers.
- `manifest.json` — legacy v1 file list pointing at `archived/` paths.
- `assets/notes/SKILL.from-standalone.md` — migration leftover, not system content.

## Notes

- `components/<Comp>/preview.html` and `guidelines/*.html` render inside the
  Claude Design pane, which injects `tokens.css`, `bundle.css`, React and
  `bundle.js`; opened straight from disk they are unstyled. The catalog template
  loads them itself through `templates/catalog-app/ds-base.js`.
- `fonts/Inter-*.woff2` are byte-identical to `design-system/fonts/`.

## Re-syncing

1. Read the artifact's `project/` files (the Artifact tool's `read` with `paths`).
2. Copy the folders listed above over this tree; skip the excluded files.
3. `python3 claude-design/compile-tokens.py`, then `git diff` `tokens.css`: it should
   match the pulled copy. If not, the artifact's compile is stale or the script
   needs a new token family.
4. Compare `tokens.css` with `design-system/tokens/acme.css` and update this record.
