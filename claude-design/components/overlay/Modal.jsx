import React from 'react';
import { useDialog } from './useDialog.jsx';
export function Modal({ open = true, title, footer, onClose, dismissOnBackdrop = true, static: isStatic = false, children }) {
  const titleId = 'acme-modal' + React.useId().replace(/:/g, '') + '-title';
  const ref = useDialog({ open, isStatic, onClose, dismissOnBackdrop, body: '.acme-modal__body', footer: '.acme-modal__footer' });
  if (!open) return null;
  const panel = (
    <>
      <div className="acme-modal__header">
        <h2 className="acme-modal__title" id={titleId}>{title}</h2>
        {onClose && (
          <button type="button" className="acme-btn acme-btn--ghost acme-btn--sm acme-btn--icon" aria-label="Close" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18" /><path d="M6 6l12 12" /></svg>
          </button>
        )}
      </div>
      <div className="acme-modal__body">{children}</div>
      {footer && <div className="acme-modal__footer">{footer}</div>}
    </>
  );
  // Static rendering: a picture of the dialog for mockups and previews, with no top layer and no focus handling.
  if (isStatic) return <div className="acme-modal-backdrop"><div className="acme-modal" role="dialog" aria-labelledby={title ? titleId : undefined}>{panel}</div></div>;
  return <dialog className="acme-modal" aria-labelledby={title ? titleId : undefined} ref={ref}>{panel}</dialog>;
}
