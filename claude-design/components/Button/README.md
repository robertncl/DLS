ACME button — use for actions; one ink primary per view, danger only for destructive, confirmed actions.

```jsx
<Button variant="primary">Add to order</Button>
<Button>Cancel</Button>
<Button variant="ghost" size="sm">Details</Button>
<Button variant="danger">Delete 12 products</Button>
<Button variant="primary" size="lg" block>Create order</Button>
<Button variant="ghost" iconOnly aria-label="Search orders">{searchIcon}</Button>
<Button variant="primary" busy>Add to order</Button>
<Button href="/orders">View orders</Button>
```

Variants: primary (ink fill — Graphite 900 with a white label — ONE per view), secondary (white with a `border-control` edge, default), ghost (toolbars, cards, table rows, the app bar), danger (Signal Red fill — red on a control only ever means destructive; usually the solid action of a confirmation step). Ink hover lightens to Graphite 700 and pressed settles to 800; danger hover goes one step deeper; nothing scales or bounces.

Sizes follow the density: sm 32px (44px on touch; dense toolbars, table rows), default 40px (48px on touch), lg 48px (marketing, checkout, the foot of a phone screen). Rounded rectangles at 6px (`radius-md`), shared with inputs. Labels 14px / 500, verb-first sentence case.

- `block` — full width, for the primary action at the foot of a compact screen or in a Sheet. Never in a toolbar or table row.
- `iconOnly` — square at the control height. You supply the icon and an `aria-label`.
- `busy` — the label stays and a spinner joins it, in the icon's place if there is one. Repeat presses are ignored and focus is kept.
- `href` — renders a link that looks like a button. With `disabled` it loses its href and is marked `aria-disabled`.
- `disabled` — surface fill with subtle ink (4.9:1) rather than fading. Say why in adjacent help text.
