Card — one noun-titled thing (product, order, metric).

```jsx
<Card media="16:9" title="Rocket skates" footer={<Button size="sm">Details</Button>}>
  <p style={{color:'var(--acme-color-text-muted)',fontSize:14,margin:0}}>Twin-turbine. Self-balancing. Mostly.</p>
</Card>
<Card href="/catalog/anvil" media="16:9" title="Anvil, classic 45 kg">…</Card>
```

A bordered raised surface: hairline, 10px radius, resting shadow-sm. Title 16px / 600; the media well and footer are recessed `surface` bands under hairlines. `href` makes the whole card one link, and `interactive` gives the same hover to a card you wire yourself — hover firms the edge to `border-control` and raises to shadow-md, no scaling. An interactive card is one target: no buttons or links inside it. Grid cards: 24px gaps, 3–4 columns max, card actions are secondary/ghost.
