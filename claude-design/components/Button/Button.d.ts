/**
 * ACME button. One ink primary per view; danger always pairs with a confirmation.
 * Labels are verb-first, specific, sentence case — never "OK"/"Submit".
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Default "secondary". Primary is the ink fill — one per view. Danger is the Signal Red fill — destructive, confirmed actions only. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** sm = 32px, 44px on touch (dense toolbars, table rows) · default 40px, 48px on touch · lg = 48px */
  size?: 'sm' | 'lg';
  /** Full width: the primary action at the foot of a compact screen or in a Sheet */
  block?: boolean;
  /** Square at the control height; pass the icon as children and always an aria-label */
  iconOnly?: boolean;
  /** Keeps the label, adds a spinner and aria-busy, ignores repeat presses without losing focus */
  busy?: boolean;
  /** Renders a link with the button's look */
  href?: string;
  /** Surface fill with subtle ink, never a faded opacity. A link loses its href and gets aria-disabled. */
  disabled?: boolean;
  children?: React.ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;
