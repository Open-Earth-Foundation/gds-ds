import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { join } from '../../utils';
import styles from './Table.module.css';

/**
 * What the application says about a row. Hover is not here: it is CSS.
 * `empty` and `saved` change nothing on the row itself: the cells and the detail under it show them.
 */
export type TableRowState = 'default' | 'empty' | 'active' | 'saved' | 'expanded';

type RootProps = Omit<ComponentProps<'table'>, 'className'> & {
  className?: string;
  /** Alternate row backgrounds with table.row.striped.bg. Not in Figma. */
  striped?: boolean;
};
type RowProps = Omit<ComponentProps<'tr'>, 'className'> & {
  className?: string;
  /** Figma State. `active` is the row being edited; `expanded` the row opened into its details. */
  state?: TableRowState;
  /** The row holds something to edit: it tints under the pointer. */
  editable?: boolean;
  /** Not in Figma. */
  selected?: boolean;
};
type CellLooks = {
  className?: string;
  /** Right-aligned, tabular figures. Figma aligns every column left: set it where figures are compared. */
  numeric?: boolean;
  /** A second line under the content, smaller and quieter (Figma "Note"). */
  note?: ReactNode;
};
type HeaderCellProps = Omit<ComponentProps<'th'>, 'className'> & {
  className?: string;
  numeric?: boolean;
};
type RowHeaderProps = Omit<ComponentProps<'th'>, 'className'> & CellLooks;
type CellProps = Omit<ComponentProps<'td'>, 'className'> &
  CellLooks & {
    /** Supporting text, such as a source: smaller and quieter. */
    secondary?: boolean;
  };
type DetailProps = Omit<ComponentProps<'td'>, 'className'> & {
  className?: string;
  /** No padding: for content that brings its own, such as an InlineToast. */
  flush?: boolean;
};

/**
 * A wrapper that scrolls sideways takes a place in the tab order, so the arrow keys scroll it, and is a
 * region named by the table's caption or label (WCAG 2.1.1). A table that fits gets neither, and a
 * visually hidden one (a box of one pixel) is left alone.
 */
function useScrollRegion() {
  const box = useRef<HTMLDivElement>(null);
  const [region, setRegion] = useState<{ name?: string } | null>(null);
  useEffect(() => {
    const el = box.current;
    const table = el?.querySelector('table');
    if (!el || !table || typeof ResizeObserver === 'undefined') return;
    const measure = () => {
      const scrolls = el.clientWidth > 1 && el.scrollWidth > el.clientWidth;
      const name =
        table.getAttribute('aria-label') ?? table.caption?.textContent?.trim() ?? undefined;
      setRegion((was) =>
        !scrolls ? null : was && was.name === name ? was : { name: name || undefined },
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    observer.observe(table);
    measure();
    return () => observer.disconnect();
  }, []);
  return {
    ref: box,
    tabIndex: region ? 0 : undefined,
    role: region?.name ? ('region' as const) : undefined,
    'aria-label': region?.name,
  };
}

function Root({ className, striped, ...rest }: RootProps) {
  const scroll = useScrollRegion();
  return (
    <div className={styles.scroll} {...scroll}>
      <table
        className={join(styles.root, className)}
        data-striped={striped || undefined}
        {...rest}
      />
    </div>
  );
}
const Head = ({ className, ...rest }: ComponentProps<'thead'>) => (
  <thead className={join(styles.head, className)} {...rest} />
);
const Body = ({ className, ...rest }: ComponentProps<'tbody'>) => (
  <tbody className={join(styles.body, className)} {...rest} />
);
/** Holds the total row. */
const Foot = ({ className, ...rest }: ComponentProps<'tfoot'>) => (
  <tfoot className={join(styles.foot, className)} {...rest} />
);
const Row = ({ className, state = 'default', editable, selected, ...rest }: RowProps) => (
  <tr
    className={join(styles.row, className)}
    data-state={state}
    data-editable={editable || undefined}
    data-selected={selected || undefined}
    aria-selected={selected}
    {...rest}
  />
);
/** The closing row: a label and the total. Put it in `Table.Foot`. */
const TotalRow = ({
  className,
  ...rest
}: Omit<ComponentProps<'tr'>, 'className'> & { className?: string }) => (
  <tr className={join(styles.totalRow, className)} {...rest} />
);
const HeaderCell = ({ className, numeric, ...rest }: HeaderCellProps) => (
  <th
    scope="col"
    className={join(styles.headerCell, className)}
    data-numeric={numeric || undefined}
    {...rest}
  />
);
/** The content of a cell, with the note under it when there is one. */
function content(children: ReactNode, note: ReactNode) {
  if (note == null || note === false) return children;
  return (
    <>
      <span className={styles.primary}>{children}</span>
      <span className={styles.note}>{note}</span>
    </>
  );
}
/** The cell that names its row, such as the activity. It looks like any other cell. */
const RowHeader = ({ className, numeric, note, children, ...rest }: RowHeaderProps) => (
  <th
    scope="row"
    className={join(styles.cell, className)}
    data-numeric={numeric || undefined}
    {...rest}
  >
    {content(children, note)}
  </th>
);
const Cell = ({ className, numeric, secondary, note, children, ...rest }: CellProps) => (
  <td
    className={join(styles.cell, className)}
    data-numeric={numeric || undefined}
    data-secondary={secondary || undefined}
    {...rest}
  >
    {content(children, note)}
  </td>
);
/**
 * A full-width row that belongs to the row above it: the edit strip of an active row, the details of an
 * expanded row, the InlineToast under a saved row. The line that closes the row moves under it.
 */
const Detail = ({ className, colSpan, flush, ...rest }: DetailProps) => (
  <tr className={styles.detail}>
    <td
      className={join(styles.detailCell, className)}
      colSpan={colSpan}
      data-flush={flush || undefined}
      {...rest}
    />
  </tr>
);
/** A full-width row for "no rows" and similar states; the text is table.empty.fg. */
const Empty = ({ className, colSpan, ...rest }: ComponentProps<'td'>) => (
  <tr className={styles.row}>
    <td className={join(styles.empty, className)} colSpan={colSpan} {...rest} />
  </tr>
);

/**
 * Anatomy: scroll > table.root[data-striped] >
 *   head(row > header-cell[data-numeric]*)
 *   + body((row[data-state][data-editable][data-selected] > cell[data-numeric][data-secondary]*(primary + note)?) + detail(detail-cell[data-flush])?)*
 *   + foot(total-row > cell*)
 * Plain semantic HTML. Hover is CSS; the row states are props. Sorting, selection and pagination are
 * the module's concern.
 */
export const Table = {
  Root,
  Head,
  Body,
  Foot,
  Row,
  TotalRow,
  HeaderCell,
  RowHeader,
  Cell,
  Detail,
  Empty,
};
