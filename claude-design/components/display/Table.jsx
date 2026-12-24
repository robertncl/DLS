import React from 'react';
export function Table({ columns, rows, caption, selected, onSelect, rowId = 'id', rowLabel, children }) {
  const cap = caption && <caption className="acme-visually-hidden">{caption}</caption>;
  if (children) return <table className="acme-table">{cap}{children}</table>;
  const cols = columns || [];
  const data = rows || [];
  const selectable = typeof onSelect === 'function';
  const picked = selected || [];
  const ids = data.map(r => r[rowId]);
  const count = ids.filter(id => picked.includes(id)).length;
  const all = ids.length > 0 && count === ids.length;
  const toggle = id => onSelect(picked.includes(id) ? picked.filter(p => p !== id) : [...picked, id]);
  // Select-all touches only the rows shown; a selection held on another page stays.
  const toggleAll = () => onSelect(all ? picked.filter(p => !ids.includes(p)) : [...picked, ...ids.filter(id => !picked.includes(id))]);
  const box = (label, checked, onChange, mixed) => (
    <label className="acme-choice">
      <input type="checkbox" checked={checked} onChange={onChange} ref={el => { if (el) el.indeterminate = !!mixed; }} />
      <span className="acme-visually-hidden">{label}</span>
    </label>
  );
  return (
    <table className="acme-table">
      {cap}
      <thead><tr>
        {selectable && <th scope="col" className="acme-table__select">{box('Select all', all, toggleAll, count > 0 && !all)}</th>}
        {cols.map(c => <th key={c.key} scope="col" className={c.numeric ? 'acme-table__num' : undefined}>{c.label}</th>)}
      </tr></thead>
      <tbody>{data.map((r, i) => {
        const on = selectable && picked.includes(ids[i]);
        return (
          <tr key={selectable ? ids[i] : i} aria-selected={selectable ? on : undefined}>
            {selectable && <td className="acme-table__select">{box(rowLabel ? rowLabel(r) : 'Select ' + ids[i], on, () => toggle(ids[i]))}</td>}
            {cols.map(c => <td key={c.key} className={c.numeric ? 'acme-table__num' : undefined}>{r[c.key]}</td>)}
          </tr>
        );
      })}</tbody>
    </table>
  );
}
