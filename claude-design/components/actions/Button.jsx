import React from 'react';
export function Button({ variant = 'secondary', size, block = false, iconOnly = false, busy = false, href, disabled = false, className = '', onClick, children, ...rest }) {
  const cls = ['acme-btn', 'acme-btn--' + variant, size ? 'acme-btn--' + size : '', block ? 'acme-btn--block' : '', iconOnly ? 'acme-btn--icon' : '', className].filter(Boolean).join(' ');
  // Busy ignores repeat presses here instead of using `disabled`, which would drop keyboard focus.
  const press = busy ? e => e.preventDefault() : onClick;
  if (href !== undefined) {
    // A link has no disabled attribute: it loses its href and says so.
    const target = disabled ? { role: 'link', 'aria-disabled': true } : { href, onClick: press };
    return <a className={cls} aria-busy={busy || undefined} {...rest} {...target}>{children}</a>;
  }
  return <button type="button" className={cls} disabled={disabled} aria-busy={busy || undefined} onClick={press} {...rest}>{children}</button>;
}
