List — the phone-sized form of a table: one row per record, each row one target.

```jsx
<List label="Open orders" items={[
  {id:'4417', title:'Order #4417', meta:'3 items · Arrives Jul 18', badge:<Badge variant="info">Packing</Badge>, href:'/orders/4417'},
]} />
<List inset items={[{title:'Anvil, classic 45 kg', meta:'Qty 2', value:'$2,408.00'}]} />
```

Use it below 640px wherever a table would need more than three columns, and at any width for short groups of settings or line items. Same data, same order, same words as the table.

Rows are at least 64px with a hairline under each, and run edge to edge with `--acme-gutter` side padding. Title 16px / 500, meta 14px muted on one line with facts joined by a middle dot. Trailing: at most one Badge or one `value`.

- With `href` the row is a link and gets a chevron, which means "opens a screen". With only `onClick` it is a button. With neither it is plain content with no hover.
- Never put a second button or link inside a row; move that action to the detail screen or a Sheet.
- `inset` draws a bordered 10px-radius group inside a padded page. Never inside a Card.
- When empty, say what belongs here and offer the action that fills it.
