import React from 'react';
import { Wordmark } from '../brand/Wordmark.jsx';
export function Topbar({ links = [], current, back, title, children }) {
  return (
    <header className="acme-topbar">
      {back ? (
        <a className="acme-btn acme-btn--ghost acme-btn--icon" href={back.href || '#'} aria-label={back.label} onClick={back.onClick}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m15 18-6-6 6-6" /></svg>
        </a>
      ) : <Wordmark />}
      {title && <span className="acme-topbar__title">{title}</span>}
      {links.length > 0 && (
        <nav className="acme-topbar__nav" aria-label="Primary">
          {links.map(l => {
            const label = typeof l === 'string' ? l : l.label;
            const href = typeof l === 'string' ? '#' : (l.href || '#');
            return <a key={label} className="acme-topbar__link" href={href} onClick={l.onClick} aria-current={label === current ? 'page' : undefined}>{label}</a>;
          })}
        </nav>
      )}
      {children && <div className="acme-topbar__actions">{children}</div>}
    </header>
  );
}
