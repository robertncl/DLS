Opaque full-width app bar on the canvas, capped by a hairline: wordmark, up to 5 destinations beside it, actions pushed right.

```jsx
<Topbar links={['Catalog','Orders','Depots','Account']} current="Catalog">
  <Button variant="ghost" size="sm">Search</Button>
  <Button size="sm">Sign out</Button>
</Topbar>
<Topbar back={{href:'/orders', label:'Back to orders'}} title="Orders" />
```

56px tall at both densities plus the top safe area, zero elevation: no shadow, no blur. Side padding follows `--acme-gutter`. The current page is ink text on a `surface-hover` fill; hover on the other links is the lighter `surface` fill, so position reads stronger than hover. Children render in the actions slot (search, account, at most one small primary).

Below 640px the bar keeps the wordmark and actions and drops its destinations; ship a Tabbar with the same ones. A pushed screen on a phone (a record opened from a List) uses `back` and `title` in place of the wordmark.
