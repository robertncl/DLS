# ACME Corp Design System

The design language system for **ACME Corp** — a fictional industrial-catalog company ("Everything you need. Instantly."). ACME ("A Company that Makes Everything"), est. 1949, ships anvils, rocket skates, portable holes, and 40,000 other products anywhere on Earth. The brand is confident, industrial, and a little playful — a heritage hardware catalog rebuilt as a modern product company.

**Source:** built from https://github.com/robertncl/DLS (the `design-system/` tree: brand, foundations, tokens, component specs, previews), currently v6.0.1. Explore that repo for the canonical prose specs — this project is a faithful, componentized recreation.

One system for **web and mobile apps**: the same tokens, type and components on both, with two control densities (pointer and touch) and three window classes (compact, medium, expanded). See *Web and mobile* below.

## Brand pillars

1. **Instant** — interfaces feel fast, motion is snappy, copy gets to the point.
2. **Considered** — a crisp, quiet page, precise hairlines, product-grade restraint. Structure is visible and calm; colour is reserved for meaning. Decoration must earn its place.
3. **Wile-E-proof** — interfaces are forgiving: destructive actions confirm, errors explain how to recover.

## Non-negotiables

1. **Every colour has one job.** Ink acts (one primary per view), Blue interacts (links, focus, checked, selected), Green / Amber / Red / Blue report status, Signal Red signs the brand. Everything else is Graphite.
2. **Red on a control means destructive** — nothing else clickable is red. Editorial red (`--acme-color-accent`) stays in decks and reports.
3. Semantic tokens only (`--acme-color-*`); no hex in product code.
4. 4px spacing grid — if it isn't a token, it isn't a size. Control heights and page gutters come from `--acme-control-*` and `--acme-gutter`, never from fixed values, so both densities hold.
5. One typeface (Inter), sentence case everywhere; headings are 600 with tight tracking; buttons are verb-first and specific.
6. All text meets WCAG AA and control boundaries meet 1.4.11 (palette pre-verified).
7. Status never relies on hue alone: badges carry an icon and a word, alerts an icon and a title. Focus rings are Blue, never restyled per component.
8. On touch nothing tappable is smaller than 44×44px, and navigation always pairs an icon with a label.
9. Surfaces are opaque and bordered: raised surfaces take a 1px hairline, shadows only say how high, nothing is translucent or bounces.

## CONTENT FUNDAMENTALS

ACME sounds like a veteran shopkeeper: **plainspoken, confident, dryly funny**.

- **Plainspoken.** Short sentences. Concrete nouns. Never "leverage", "seamless", "solutions".
- **Confident, not boastful.** "Ships today" beats "blazingly fast logistics".
- **Dry humor, rationed.** One wink per screen; never in errors about money, safety, or data loss.
- **On the user's side.** Errors say what happened, why, and the next step — in that order.

Casing & mechanics:
- Sentence case everywhere: headings, buttons, labels, table headers ("Track order", not "Track Order").
- Buttons verb-first and specific: "Delete 12 products", never "Confirm"/"OK"/"Submit".
- Numbers as numerals ("3 items"); absolute dates when it matters ("Arrives Jul 18"), relative when ambient ("Updated 2 hours ago").
- Never blame the user; avoid exclamation marks (max one per flow).
- No emoji anywhere in product UI.

Tone by context (examples from the source):
- Marketing / empty states — warm, playful: "Nothing here yet. The catalog has 40,000 ideas."
- Transactional — neutral, brisk: "Order #4417 confirmed. Arrives Thursday."
- Recoverable errors — calm, directive: "Card declined. Try another card or contact your bank."
- Destructive — serious, zero humor: "This deletes 12 products permanently. This can't be undone."
- Success — brief: "Saved."

Vocabulary: say *order* (not purchase transaction), *ships/arrives*, *price*, *delete* (permanent) vs *remove* (reversible), *sign in/out* (not login).

## VISUAL FOUNDATIONS

- **Color:** a crisp Graphite page where every colour has one job, light theme only. **Graphite** (`--acme-gray-*`, a cool near-neutral with a hint of blue; white canvas, anchor `900 #15181D`) builds every surface, border and word, and fills the primary action with **ink**: the one solid primary per view is Graphite 900 (white label 17.8:1), hover lightens to 700, pressed settles to 800. **Blue** (`--acme-blue-*`, anchor `600 #1F57C9`) marks everything you can interact with: links (blue-700), the focus ring, checked controls and switch tracks (blue-600), selected rows (`selected-soft`, blue-50 — text stays ink) and the chart takeaway. **Green / Amber / Red / Blue** report success, warning, danger and info, each as a `*-soft` / `*-soft-text` / `*-border` set that always travels together, plus a status ink for icons. **Signal Red** (`--acme-red-*`, anchor `600 #C91C15`) signs the brand — the wordmark mark, and the editorial marks in decks and reports via `--acme-color-accent` (red-700: kickers, rules, numerals, callouts) — and on a control means destructive, nothing else (`danger-emphasis` red-600, hover red-700). Charts: `--acme-color-data` (Graphite 400) carries every mark, `--acme-color-data-highlight` (blue-600) marks the single takeaway, always direct-labelled; Blue against grey stays distinct under protanopia and deuteranopia. There is **no dark theme** (`color-scheme: light`, no `data-theme` switch); the only dark surface is the deck bookend, which pins its own colours.
- **Type:** one family — **Inter** sets headings, body, UI and the wordmark; hierarchy comes from size, weight, tracking and colour. **JetBrains Mono** for code, SKUs and tabular identifiers only. Rem scale 12→48px; body 16px, UI 14px, captions/badges/table headers 12px minimum. Weights: 400 body, 500 UI (buttons, labels, nav, tabs, badges, table headers), 600 headings and emphasis, 700 the wordmark only. Tracking tokens: `--acme-tracking-tight` (−0.02em) at 24px and up, `--acme-tracking-snug` (−0.011em) from 16–20px and on buttons, `--acme-tracking-caps` (+0.06em) for the few uppercase editorial kickers. Headings `text-wrap: balance`, paragraphs `pretty`. Tables and stats use `tabular-nums`. No italics for emphasis in UI.
- **Spacing:** strict 4px grid, tokens `--acme-space-1…24` (4→96px). Card padding 20, section padding 24, between groups 32, between page sections 48. Container 1200px max, 12-col grid with 24px between columns; page edges use `--acme-gutter` (16px compact, 24px medium, 32px expanded). Proximity rule: space within a group < space between groups.
- **Shape:** crisp, product-grade radii. 4px (badges, checkboxes), 6px (buttons and inputs share this, so forms and controls read as one family; nav links), 10px (cards, alerts, inset lists), 12px (modals, bottom sheets). Pills (full radius) are reserved for the switch track, tab counts and the sheet handle. Nesting decreases radius: modal (12) › card (10) › field (6) › checkbox (4). Inputs and switch tracks keep a `border-strong` hairline (3:1+); secondary buttons take the lighter `border-control` edge, which the label and shadow-sm make legible.
- **Elevation:** hairline + soft graphite-tinted shadow, never a shadow alone. Resting (border + shadow-sm — cards, buttons, inputs), raised (border-control + shadow-md — hovered interactive cards, dropdowns), floating (border + shadow-lg — modals, bottom sheets, command palettes). The app bar and tab bar sit at zero elevation, separated only by a hairline. Recessed `surface` bands (table header, card and modal footers, callouts) carry structure without lifting anything.
- **Motion:** calm and precise — interfaces respond immediately and settle without ceremony; motion explains cause and effect, it never entertains and never overshoots. 100/150/250/400ms; ease-out for anything entering or responding, ease-in-out for position changes and exits. No spring, bounce, or overshoot anywhere — a press is acknowledged by its `:active` color step, not by deforming. Animate only opacity + transform (plus color/border/shadow transitions on controls); translations 4–8px, scale from 0.98 (never from 0). Nothing loops except progress indicators; the one built in is the busy button's spinner (linear, one turn every 800ms; it stands still under reduced motion). If you animate a sheet in, use 8px up plus a fade over 250ms. No entrance animation on page load. `prefers-reduced-motion` collapses every duration to ~0.
- **Hover states:** the ink primary lightens one step (graphite-700) and settles on press (800); danger goes one step deeper; secondary tints to `surface` and firms its edge to `border-strong`; ghost fills with `surface-hover` and darkens text; nav links fill `surface`; table and list rows fill `surface`. Touch has no hover, so never hide information or actions behind it. Selected/current states (active tab, current nav link) stay put and outrank hover. Disabled controls take the `surface` fill with `text-subtle` ink (4.9:1), never a faded opacity; a disabled switch keeps its thumb on the side it was set to.
- **Focus:** a 2px Blue ring, 2px outside the control, following the control's own radius. List rows and tab bar items run edge to edge, so theirs is drawn inside.
- **Backgrounds & imagery:** flat token surfaces — no gradients, patterns, or textures. Product photography on plain `--acme-color-surface` (pale graphite) backgrounds, soft daylight, gentle shadows. Illustration: single-weight ink linework on white, the occasional Signal Red accent stroke, no gradients. No stock-photo handshakes. Ever.
- **Transparency/blur:** none — every surface in this system is opaque. The modal and sheet backdrop is `--acme-color-scrim` (Graphite 950 at 45%) with no blur.
- **Cards:** bordered surface-raised panel, 10px radius, shadow-sm resting / border-control + shadow-md on hover if interactive, 20px body padding, 16px / 600 title, optional 16:9 media well and a recessed footer band under a hairline. Never card-on-card.
- **Layout:** the top bar is a full-width, opaque, 56px app bar capped by a bottom hairline (not a floating panel) — wordmark, then up to five destinations beside it, then an actions slot pushed right. The current page is ink text on a `surface-hover` fill. Below 640px the destinations move to a tab bar at the bottom edge.

## WEB AND MOBILE

Colour, type, spacing, radius, elevation, motion and voice are the same everywhere. Two things change between a pointer and a thumb — density and navigation — and nothing else.

| | Web, pointer | Mobile, touch |
| --- | --- | --- |
| Control height (`--acme-control-sm/md/lg`) | 32 · 40 · 48px | 44 · 48 · 48px |
| Minimum target | 32px with 8px clearance | 44×44px (`--acme-touch-target`), 8px apart |
| Page gutter (`--acme-gutter`) | 24px medium, 32px expanded | 16px compact |
| Primary navigation | `Topbar`, up to 5 destinations | `Tabbar`, the same destinations |
| Collections | `Table` | `List`, 64px rows |
| Overlays | `Modal`, centred | `Sheet`, from the bottom edge |
| Primary action | Top right of the page header | Full-width `<Button size="lg" block>` at the foot of the screen |
| Input text | 14px | 16px, so phones don't zoom on focus |

- **Density is a token switch, not a second set of components.** Touch density turns on by itself on coarse pointers. Where the browser can't tell — native webviews, mockups, a phone frame on a canvas — add the class `acme-touch` to the root element.
- **Window classes:** compact below 640px, medium 640–1023px, expanded from 1024px. Design for the class, not the device. A responsive page ships both the Topbar and the Tabbar; CSS shows the right one.
- **Pushed screens on a phone** (a record opened from a list) replace the wordmark with a back link and the parent's name: `<Topbar back={{href, label}} title="Orders" />`.
- **Safe areas:** the bars and the sheet pad themselves with `--acme-safe-top` and `--acme-safe-bottom`. Set `viewport-fit=cover` in the page's viewport meta tag, and use the second for any footer you pin yourself.
- **Text size:** layouts must hold at 200% text.
- **Native apps** always use touch density. Refer to semantic colour names, never to a ramp step; 1rem is 16pt or 16dp. Status bar, keyboard and share sheet stay native.

See `guidelines/platforms-mobile.html` for a full phone screen and `guidelines/platforms-density.html` for the two densities.

## ICONOGRAPHY & ASSETS

- **The source repo ships no icon font, SVG set, or image assets.** The only icons are four status glyphs built into Badge and Alert (check, triangle, cross-in-circle, info-in-circle), the Modal's close cross, the List's chevron and the Topbar's back arrow: inline SVG on a 24px grid, 2px round stroke, `currentColor`. Tab bar icons are supplied by you. Alert icons take the status hue; they are required, so status reads without colour. There is **no logo file**: the brand mark is a CSS component — a Signal Red rounded square (corner radius 0.3 × its height) with an upright white capital "A", plus "ACME" in Inter 700 uppercase, 12% tracking. Use the `Wordmark` component (`components/brand/`); never draw a substitute logo.
- Emoji: never used. No unicode characters as icons (no ✓ ▲ ✕ ⓘ) — use the SVG glyphs above.
- When icons are genuinely needed, use **Lucide from CDN** (1.5–2px stroke, matches the precise, product-grade feel) and pair every status icon with a text label. **This is a substitution** — the source defines no icon system; flag icon choices to stakeholders.
- Wordmark rules: clearspace ≥ mark height; mark never below 20×20px; on dark grounds — a Graphite 900/950 band in the light page, or a dark slide — use `<Wordmark onDark />` at 20px+ (white letters, mark lifts to `red-500` so it stays a bright 3:1+ shape, 4.4:1 on Graphite 950); mark alone OK ≥24px (favicon/avatar). Don't recolor, stretch, outline, italicise or shadow it, don't swap the face, and never place it on a Signal Red or other saturated ground.

## Presentation & document patterns

The source repo also defines two long-form patterns (CSS classes in `components/bundle.css`, not yet componentized here):
- **Slides** (`.acme-slide` + `__frame/__kicker/__title/__meta/__body/__bullets/__footer/__chart`) — 16:9, `cqi`-sized so one markup scales from thumbnail to projector. Five masters (dark bookends keep every text colour AA on Graphite 950: title `gray-100`, body `gray-300`, footer `gray-400`): title (dark Graphite hero), section divider (dark bookend — an oversized Signal Red numeral marks it), content, data (neutral Graphite bars, the one Blue bar highlights the takeaway), closing (dark). Kickers and bullet markers use `--acme-color-accent` (Signal Red), pinned lighter (red-300, 8.6:1) inside dark bookends for contrast. Slide titles are Inter 600 with tight tracking.
- **Reports** (`.acme-doc` + `-kicker/-rule/-meta`, `.acme-callout`, `.acme-figure`, `.acme-doc-footer`) — 65ch measure, self-numbering headings, Signal Red (`--acme-color-accent`) in exactly three places: cover rule, heading numerals, callout accent — never used as an action color here, just an editorial mark.

See `guidelines/pattern-slide.html` and `guidelines/pattern-doc.html` for specimens.

## Fonts

Self-hosted from `fonts/` and declared in `tokens.css`, so nothing loads from a font CDN:
- **Sans (and headings):** **Inter** 400, 500, 600, 700 — the single brand family, as in the source. `--acme-font-display` is kept as an alias of the sans stack so code written against v4 still resolves.
- **Mono:** **JetBrains Mono** 400, 600 (self-hosted here; the source names it in its stack but ships no file).

Both are SIL OFL 1.1 (licences in `assets/Fonts/`). The v4 serif display face and its stand-in (Source Serif 4) were retired with the v5 sync.

## Index

- `tokens.json` — the tokens: Graphite, Signal Red, Blue, Green and Amber primitives plus every semantic colour (light theme only), type families and text styles, spacing and the page gutter, radii, control sizes, shadows. Edited on the page.
- `tokens.css` — compiled from `tokens.json` (`--acme-*` custom properties, a class per text style, `@font-face`). Load first.
- `components/bundle.css` — everything `tokens.json` can't hold: type scale (`--acme-text-*`), leading, tracking, motion, safe areas, the touch density and window-class switches, base styles, core `.acme-*` component classes, slide + doc patterns. Load after `tokens.css`.
- `components/bundle.js` — React primitives on `window.ACMEDesignSystem_739be1`; sources in `components/<group>/<Comp>.jsx`, props in `components/index.d.ts`, guidelines and a live preview in `components/<Comp>/`.
  - Brand: Wordmark · Actions: Button · Forms: Field, Input, Select, Textarea, Choice, Switch
  - Display: Card, Badge, Alert, Table, List · Navigation: Topbar, Tabbar, Tabs, Breadcrumbs · Overlay: Modal, Sheet
- `guidelines/` — foundation specimen cards (colour ramps, semantic and status colours, type, spacing, shape, motion, voice, wordmark, phone screen, densities, slide + doc patterns)
- `templates/catalog-app/` — ACME catalog app template (browse → product → order flow), for desktop and phone widths

Component inventory matches the source exactly (button, forms, card, badge, alert, table, list, navigation with app bar, tab bar, tabs and breadcrumbs, modal, sheet + the wordmark). **Intentional additions:** none.

## Caveats

- Light theme only, matching the source (`acme.css` declares `color-scheme: light`); the deck's dark bookends are the one dark surface.
- The v5 sync (2026-11-06, `master@d1665db`, PR #12) moved the system from v4's Stone + Signal Red to **Graphite + ink + Blue**: the primary is ink, Blue is interaction, each status has its own hue, and Signal Red is the brand signature plus danger. The Crimson ramp, `danger-emphasis-active` and the serif display face are gone. See `github.md` for the sync record and local deviations.
- v5.1.0 (2026-11-08, `master@b56be90`, PR #14) changes no tokens: it moves this project's accessibility fixes upstream — readable disabled states, a focus ring that keeps the control's radius, status icons in badges and alerts, `.acme-visually-hidden`, `.acme-btn--icon`, `.acme-wordmark--on-dark`, and the Field, Tabs and Modal keyboard and ARIA behaviour.
- v6.0.1 (2026-12-24, `master@42d7348`, PRs #15 and #16) adds touch density, window classes, the tab bar, list and bottom sheet. Colours, type, spacing steps, radii and shadows are unchanged. `Modal` is now a real `<dialog>`: in a mockup or canvas, pass `static`, or it opens over the whole page.
- No icon set or image/logo assets exist in the source repo — icons would be a Lucide CDN substitution if ever needed, and no logo file exists (the wordmark is CSS-only). Flag any of these if you supply real files.
- Component and token values come from `design-system/tokens/acme.css` and the `design-system/components/*.md` specs in the DLS repo, with the local fixes listed under *Local deviations* in `github.md` (named scrim and wordmark tokens, dark-slide accents); behavior notes (validation, empty/loading states) are inferred from those specs, not from live product code.
- The catalog UI kit is an original composition of ACME's real components/tokens applied to a plausible catalog flow — the DLS repo has no screen-level mockups to copy pixel-for-pixel.

**Ask:** tell us what's off — palette balance, copy voice, a missing component, a UI kit screen that doesn't match a real ACME product — and we'll iterate until this feels right.

## Using this system in a canvas or deck

- **Design canvas:** copy `tokens.css`, `components/bundle.css` and `components/bundle.js` to the same paths under the canvas’s `project/ds/<folder>/`. Load `tokens.css`, then `components/bundle.css`, then React 18 + ReactDOM 18, then `components/bundle.js`, which defines `window.ACMEDesignSystem_739be1`; mount a component with `<x-import component-from-global-scope="ACMEDesignSystem_739be1.<Comp>" …>`. No component loads any other file. Pass `static` to `Modal` and `Sheet` so they draw in place. For a phone frame, put `class="acme-touch"` on it. Window classes follow the browser window, not the frame: in a phone frame on a wide canvas, `Tabbar` stays hidden and `Sheet` centres, unless the frame is its own page.
- **Slides deck:** nothing to copy — a deck loads no stylesheet or script of the system. Use the colours from `tokens.json` and the `.acme-slide` rules in `components/bundle.css` as reference.
