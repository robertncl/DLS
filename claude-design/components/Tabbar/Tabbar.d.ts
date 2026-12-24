/**
 * Primary navigation on compact windows — the Topbar's destinations at the bottom edge. Hidden from 640px.
 * Every item is an icon and a label; destinations only, never actions.
 */
export interface TabbarItem {
  label: string;
  /** 24px outline icon, 2px round stroke, currentColor, aria-hidden */
  icon: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
}
export interface TabbarProps {
  /** Up to 5, the same destinations as the Topbar */
  items?: TabbarItem[];
  /** Label of the current destination (gets aria-current="page": ink with a 2px bar) */
  current?: string;
  /** Accessible name of the nav. Default "Primary" */
  label?: string;
}
export declare function Tabbar(props: TabbarProps): JSX.Element;
