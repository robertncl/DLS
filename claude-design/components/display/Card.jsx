import React from 'react';
export function Card({ media, title, footer, interactive = false, href, style, children, ...rest }) {
  // With href the whole card is one link; otherwise it is an article.
  const Tag = href !== undefined ? 'a' : 'article';
  return (
    <Tag className={'acme-card' + (interactive || href !== undefined ? ' acme-card--interactive' : '')} href={href} style={style} {...rest}>
      {media !== undefined && <div className="acme-card__media">{media}</div>}
      <div className="acme-card__body">
        {title && <h3 className="acme-card__title">{title}</h3>}
        {children}
      </div>
      {footer && <div className="acme-card__footer">{footer}</div>}
    </Tag>
  );
}
