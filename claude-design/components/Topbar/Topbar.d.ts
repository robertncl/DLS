/**
 * Global app bar — full-width, opaque canvas fill capped by a bottom hairline (zero elevation, 56px).
 * Wordmark, then max 5 destinations beside it, then an actions slot pushed right; the current page is ink on surface-hover.
 * Below 640px the destinations are hidden — a Tabbar carries them.
 */
export interface TopbarProps {
  /** Destination labels (max 5) or {label, href, onClick} objects */
  links?: (string | { label: string; href?: string; onClick?: (e: React.MouseEvent) => void })[];
  /** Label of the current page (gets aria-current="page": ink text on the surface-hover fill) */
  current?: string;
  /** Pushed screens on phones: a back link in place of the wordmark. label is its accessible name, "Back to orders" */
  back?: { label: string; href?: string; onClick?: (e: React.MouseEvent) => void };
  /** The parent's name beside the back link */
  title?: React.ReactNode;
  /** Actions slot, pushed to the right edge (search, account, at most one small primary) */
  children?: React.ReactNode;
}
export declare function Topbar(props: TopbarProps): JSX.Element;
