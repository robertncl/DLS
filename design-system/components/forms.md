# Form controls

Classes: `.acme-field`, `.acme-label`, `.acme-input`, `.acme-help`,
`.acme-error`, `.acme-choice`, `.acme-switch` · Preview:
[previews/forms.html](../previews/forms.html)

## Anatomy

```html
<div class="acme-field">
  <label class="acme-label" for="sku">SKU
    <span class="acme-label__optional">(optional)</span></label>
  <input class="acme-input" id="sku" placeholder="ACME-0042">
  <p class="acme-help" id="sku-help">Find it on the blueprint label.</p>
</div>
```

- Labels sit **above** inputs, 14 px / 500, always visible — placeholders are
  examples, never labels.
- Mark **optional** fields, not required ones (most fields should be
  required).
- Help text goes below the input in `--acme-color-text-muted`, 12 px.
- Fields side by side align at the top: help text, an error or a textarea in
  one never stretches its neighbour.

## Text inputs & selects

- 40 px min height (48 px and 16 px text under touch density — see
  [spacing-layout](../foundations/spacing-layout.md#touch-targets)), `--acme-radius-md` (6 px, shared with buttons),
  `--acme-color-border-strong` border (≥ 3:1) on `--acme-color-surface-raised`,
  resting `--acme-shadow-sm`.
- `<select>` and `<textarea>` share `.acme-input`.
- Disabled: `surface` fill, hairline border, `text-subtle` value (4.9:1) —
  readable, never faded with opacity.

## Validation

- Validate on blur or submit — never on every keystroke of a first entry.
- Invalid: `aria-invalid="true"` (danger border) plus `.acme-error` text
  replacing the help text, linked via `aria-describedby`.
- Error copy states what happened and the fix: "That SKU doesn't exist. Check
  the blueprint label." Never just "Invalid input."

## Checkboxes, radios, switches

- Checkboxes and radios are **native inputs** in an `.acme-choice` row —
  themed by `accent-color`, never rebuilt from divs.
- Checked controls are **Blue** — `accent-color` is set to
  `--acme-color-selected` at the root, and the switch track matches. Blue is
  the interaction colour; see [color.md](../foundations/color.md).
- Radios need 2–5 options and a default; more options → use a select.
- Switch (`.acme-switch`, `role="switch"`) is for settings that take effect
  **immediately**. If a Save button applies the change, use a checkbox.
- Disabled: the label turns `text-subtle`. A switch also swaps its fill for a
  recessed track and a grey thumb, on or off. The thumb keeps its side, so the
  setting can still be read.

## Accessibility

- Every control has a `<label for>` — clicking the label focuses the control.
- Help and error text carry an `id` that the control lists in
  `aria-describedby`, so they are read with the field.
- Group related choices in `<fieldset>` with a `<legend>`.
- Error summaries on submit move focus to the first invalid field.
- Correct `autocomplete` attributes on identity/address/payment fields.
