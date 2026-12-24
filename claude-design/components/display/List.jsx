import React from 'react';
function Chevron() {
  return (
    <svg className="acme-list__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6" /></svg>
  );
}
export function List({ items = [], inset = false, label, className = '', children, ...rest }) {
  const cls = ['acme-list', inset ? 'acme-list--inset' : '', className].filter(Boolean).join(' ');
  return (
    <ul className={cls} role="list" aria-label={label} {...rest}>
      {children || items.map((it, i) => {
        const key = it.id ?? i;
        const inner = (
          <>
            <span className="acme-list__body">
              <span className="acme-list__title">{it.title}</span>
              {it.meta && <span className="acme-list__meta">{it.meta}</span>}
            </span>
            {it.badge}
            {it.value !== undefined && <span className="acme-list__value">{it.value}</span>}
          </>
        );
        // One target per row: a link if it opens a screen, a button if it acts, plain content otherwise.
        if (it.href !== undefined) return <li key={key}><a className="acme-list__row" href={it.href} onClick={it.onClick}>{inner}<Chevron /></a></li>;
        if (it.onClick) return <li key={key}><button type="button" className="acme-list__row" onClick={it.onClick}>{inner}</button></li>;
        return <li key={key} className="acme-list__row">{inner}</li>;
      })}
    </ul>
  );
}
