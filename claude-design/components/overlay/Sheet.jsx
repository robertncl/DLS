import React from 'react';
import { useDialog } from './useDialog.jsx';
const DISMISS_AT = 80; // px dragged down before letting go closes the sheet
export function Sheet({ open = true, title, footer, onClose, dismissOnBackdrop = true, static: isStatic = false, children }) {
  const titleId = 'acme-sheet' + React.useId().replace(/:/g, '') + '-title';
  const ref = useDialog({ open, isStatic, onClose, dismissOnBackdrop, body: '.acme-sheet__body', footer: '.acme-sheet__footer' });
  const from = React.useRef(null);
  if (!open) return null;
  // The handle and title drag the sheet down on compact windows, where it sits on the bottom edge.
  // A sheet that ignores backdrop taps ignores the drag too.
  const canDrag = !isStatic && dismissOnBackdrop && !!onClose;
  const settle = () => { from.current = null; if (ref.current) ref.current.style.translate = ''; };
  const drag = canDrag ? {
    style: { touchAction: 'none' },
    onPointerDown: e => {
      if (e.button !== 0 || window.matchMedia('(min-width: 640px)').matches) return;
      from.current = e.clientY;
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: e => { if (from.current !== null) ref.current.style.translate = '0 ' + Math.max(0, e.clientY - from.current) + 'px'; },
    onPointerUp: e => { const far = from.current !== null && e.clientY - from.current > DISMISS_AT; settle(); if (far) onClose(); },
    onPointerCancel: settle,
  } : null;
  const panel = (
    <>
      <div {...drag}>
        <div className="acme-sheet__handle" aria-hidden="true" />
        <h2 className="acme-sheet__title" id={titleId}>{title}</h2>
      </div>
      <div className="acme-sheet__body">{children}</div>
      {footer && <div className="acme-sheet__footer">{footer}</div>}
    </>
  );
  // Static rendering: a picture of the sheet for mockups and previews, with no top layer and no focus handling.
  if (isStatic) return <div className="acme-sheet-backdrop"><div className="acme-sheet" role="dialog" aria-labelledby={title ? titleId : undefined}>{panel}</div></div>;
  return <dialog className="acme-sheet" aria-labelledby={title ? titleId : undefined} ref={ref}>{panel}</dialog>;
}
