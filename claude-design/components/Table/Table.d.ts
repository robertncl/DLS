/**
 * ACME's workhorse for catalog and order data. Semantic table markup; header band in sentence case;
 * left-align text, right-align numbers (tabular-nums), never center data columns. Below 640px, more than three columns becomes a List.
 */
export interface TableColumn { key: string; label: React.ReactNode; /** Right-aligned tabular numerals */ numeric?: boolean; }
export interface TableProps {
  columns?: TableColumn[];
  /** Objects keyed by column key; cells may be ReactNodes (badges, ghost buttons) */
  rows?: Record<string, React.ReactNode>[];
  /** Visually hidden accessible name */
  caption?: string;
  /** Ids of the selected rows */
  selected?: string[];
  /** Adds the checkbox column; called with the new list of selected ids */
  onSelect?: (ids: string[]) => void;
  /** Row field that holds its unique id. Default "id" */
  rowId?: string;
  /** Accessible name of a row's checkbox, e.g. r => 'Select order ' + r.id */
  rowLabel?: (row: Record<string, React.ReactNode>) => string;
  /** Custom thead/tbody markup instead of columns/rows */
  children?: React.ReactNode;
}
export declare function Table(props: TableProps): JSX.Element;
