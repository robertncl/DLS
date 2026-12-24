Tab bar — primary navigation on phones: the app bar's destinations at the bottom edge, where a thumb reaches.

```jsx
<Tabbar current="Orders" items={[
  {label:'Catalog', href:'/catalog', icon:catalogIcon},
  {label:'Orders', href:'/orders', icon:ordersIcon},
]} />
```

It hides itself from 640px, where the Topbar shows the same destinations, so one page ships both. 56px tall plus the bottom safe area, opaque canvas, hairline on top, zero elevation. Up to five items.

- Every item is an icon **and** a label. You supply the icons: one outline family on a 24px grid, 2px round stroke, `currentColor`, `aria-hidden` (Lucide is the recommended stand-in).
- The current item is ink with a 2px ink bar on its top edge; the others are muted. Weight stays 500.
- Destinations only. Actions such as "Create order" belong on the screen.
- It sticks to the bottom of its container, so put it last in a full-height column.
