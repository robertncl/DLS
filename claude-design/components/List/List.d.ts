/**
 * The compact-window form of a Table: one row per record, 64px minimum, each row a single target.
 * Trailing content is at most one Badge or one value; rows that open a screen get a chevron.
 */
export interface ListItem {
  id?: string;
  /** The record's name — the table's key column */
  title: React.ReactNode;
  /** One muted line; join facts with a middle dot */
  meta?: React.ReactNode;
  /** One trailing Badge */
  badge?: React.ReactNode;
  /** One trailing value in tabular numerals */
  value?: React.ReactNode;
  /** The row is a link that opens a screen */
  href?: string;
  /** Without href, the row is a button that acts */
  onClick?: (e: React.MouseEvent) => void;
}
export interface ListProps {
  items?: ListItem[];
  /** Bordered group inside a padded page: order items, settings */
  inset?: boolean;
  /** Accessible name, when no heading titles the list */
  label?: string;
  /** Custom li markup instead of items */
  children?: React.ReactNode;
}
export declare function List(props: ListProps): JSX.Element;
