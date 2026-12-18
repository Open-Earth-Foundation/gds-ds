import { useId } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { join } from '../../utils';
import styles from './FieldRow.module.css';

export type FieldRowState = 'default' | 'editing' | 'saved' | 'missing-value' | 'read-only';

export interface FieldRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
  /** What the row is about (Figma "Title"). It names the row and the control inside it. */
  title: ReactNode;
  /** A line under the title. It describes the row. Not drawn in Figma. */
  note?: ReactNode;
  /** The value, or the control that edits it (Figma "Input"): text, an inline edit, a dropdown, a field. */
  children: ReactNode;
  /** After the value while it is edited: Save and Cancel. Use it when the control has no buttons of its own. */
  actions?: ReactNode;
  /**
   * What the row has to say about the value: a `ConfirmationBadge` when it was saved,
   * an attention `Tag` when it is missing.
   */
  status?: ReactNode;
  /**
   * Where the row stands. `editing` gives the control the width of the row; `saved` keeps the status
   * next to the value; `missing-value` moves the status to the end of the row; `read-only` says the
   * value cannot be changed here. Hover is not a state of the row: the control inside shows it.
   */
  state?: FieldRowState;
}

/**
 * Anatomy: root[role=group] > header(title, note?) + main(body(value, actions?), status?)
 * Props as data attributes: data-state.
 * The row lays the parts out and carries the state. What goes in the slots is the caller's.
 * The title has the id `<id>-title` and the note `<id>-note`, for a control that needs its own name.
 */
export function FieldRow({
  title,
  note,
  children,
  actions,
  status,
  state = 'default',
  id,
  className,
  ...rest
}: FieldRowProps) {
  const generatedId = useId();
  const rowId = id ?? generatedId;
  const titleId = `${rowId}-title`;
  const noteId = `${rowId}-note`;
  const hasNote = note != null && note !== false;
  return (
    <div
      role="group"
      aria-labelledby={titleId}
      aria-describedby={hasNote ? noteId : undefined}
      {...rest}
      id={rowId}
      className={join(styles.root, className)}
      data-state={state}
    >
      <div className={styles.header}>
        <div id={titleId} className={styles.title}>
          {title}
        </div>
        {hasNote && (
          <div id={noteId} className={styles.note}>
            {note}
          </div>
        )}
      </div>
      <div className={styles.main}>
        <div className={styles.body}>
          <div className={styles.value}>{children}</div>
          {actions != null && actions !== false && <div className={styles.actions}>{actions}</div>}
        </div>
        {status != null && status !== false && <div className={styles.status}>{status}</div>}
      </div>
    </div>
  );
}
