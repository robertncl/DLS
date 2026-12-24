/**
 * A modal interrupts — only for destructive confirms, short focused tasks, blocking errors.
 * More than ~4 fields or its own scrollbar → make it a page. One modal at a time. On phones, use a Sheet.
 * A real dialog element: traps focus, focuses the first field (else the first footer action), closes on Escape, and returns focus on close.
 */
export interface ModalProps {
  open?: boolean;
  /** Names the action and object: "Delete 12 products?" Labels the dialog. */
  title?: React.ReactNode;
  /** Right-aligned actions; Cancel (secondary) first, primary/danger rightmost */
  footer?: React.ReactNode;
  /** Called by Escape, the close button and the backdrop; set open to false here */
  onClose?: () => void;
  /** Set false for destructive confirms — backdrop click must not dismiss */
  dismissOnBackdrop?: boolean;
  /** Draws the open dialog for mockups and canvases: no top layer, no focus handling */
  static?: boolean;
  children?: React.ReactNode;
}
export declare function Modal(props: ModalProps): JSX.Element;
