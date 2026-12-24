import React from 'react';
export function Tabbar({ items = [], current, label = 'Primary', className = '', ...rest }) {
  return (
    <nav className={('acme-tabbar ' + className).trim()} aria-label={label} {...rest}>
      {items.map(it => (
        <a key={it.label} className="acme-tabbar__item" href={it.href || '#'} onClick={it.onClick} aria-current={it.label === current ? 'page' : undefined}>
          {it.icon}{it.label}
        </a>
      ))}
    </nav>
  );
}
