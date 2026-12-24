import React from 'react';
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
// Shared by Modal and Sheet. Opens a real <dialog> with showModal(), so the focus trap, Esc and
// top-layer stacking come from the browser; adds initial focus, backdrop dismissal and focus return.
export function useDialog({ open, isStatic, onClose, dismissOnBackdrop, body, footer }) {
  const ref = React.useRef(null);
  const live = React.useRef({});
  live.current = { onClose, dismissOnBackdrop };
  React.useLayoutEffect(() => {
    const box = ref.current;
    if (!open || isStatic || !box) return undefined;
    const prev = document.activeElement;
    const close = () => { if (live.current.onClose) live.current.onClose(); };
    const outside = e => {
      const r = box.getBoundingClientRect();
      return e.target === box && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
    };
    let pressedOutside = false;
    const onDown = e => { pressedOutside = outside(e); };
    const onClick = e => { if (pressedOutside && outside(e) && live.current.dismissOnBackdrop) close(); };
    // The parent owns `open`: Esc asks it to close instead of closing underneath it.
    const onCancel = e => { if (e.target === box) { e.preventDefault(); close(); } };
    const onClosed = e => { if (e.target === box) close(); };
    box.showModal();
    // Initial focus: the first field or control in the body, else the first (safe) footer action, else the dialog.
    const find = sel => { const el = box.querySelector(sel); return el && el.querySelector(FOCUSABLE); };
    (find(body) || find(footer) || box).focus();
    box.addEventListener('pointerdown', onDown);
    box.addEventListener('click', onClick);
    box.addEventListener('cancel', onCancel);
    box.addEventListener('close', onClosed);
    return () => {
      box.removeEventListener('pointerdown', onDown);
      box.removeEventListener('click', onClick);
      box.removeEventListener('cancel', onCancel);
      box.removeEventListener('close', onClosed);
      if (box.open) box.close();
      if (prev && prev.focus) prev.focus();
    };
  }, [open, isStatic]);
  return ref;
}
