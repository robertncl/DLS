Data table for catalog/order data.

```jsx
<Table caption="Open orders"
  columns={[{key:'id',label:'Order'},{key:'status',label:'Status'},{key:'total',label:'Total',numeric:true}]}
  rows={[{id:'#4417', status:<Badge variant="success">Shipped</Badge>, total:'$1,204.00'}]}
  selected={ids} onSelect={setIds} rowLabel={r => 'Select order ' + r.id} />
```

The header row is a recessed `surface` band between hairlines: 12px / 500, sentence case, muted. Body rows 14px with hairline borders and a `surface` hover. A sorted header (`aria-sort`) steps up to ink at 600 with a direction arrow. Status cells use Badge; row actions use small ghost Buttons, visible at rest.

Pass `onSelect` to add a leading checkbox column with a select-all box. The whole cell is the target, and `rowLabel` names each row for screen readers. Selected rows take `selected-soft` (Blue 50) as well as the checked box.

Below 640px, a table with more than three columns becomes a List: one row per record, the key column as the title. If it must stay a table, scroll it inside its own `overflow-x: auto` box — never the page.
