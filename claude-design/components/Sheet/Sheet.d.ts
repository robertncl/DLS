/**
 * The compact-window form of a Modal: rises from the bottom edge, actions stacked full-width. Centres like a modal from 640px.
 * A real dialog element with the Modal's focus, Escape and focus-return behaviour. One sheet at a time.
 */
export interface SheetProps {
  open?: boolean;
  /** Names the action and object: "Cancel order #4416?" Labels the dialog. */
  title?: React.ReactNode;
  /** Buttons with size="lg" block. Safe action first, primary/danger last — phones draw the last one on top */
  footer?: React.ReactNode;
  /** Called by Escape, a backdrop tap and a drag down; set open to false here */
  onClose?: () => void;
  /** Set false for destructive confirms — a backdrop tap or a drag must not dismiss */
  dismissOnBackdrop?: boolean;
  /** Draws the open sheet for mockups and canvases: no top layer, no focus handling */
  static?: boolean;
  children?: React.ReactNode;
}
export declare function Sheet(props: SheetProps): JSX.Element;
