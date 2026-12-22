import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import styles from './EvidenceBox.module.css';

export interface EvidenceBoxProps extends Omit<ComponentProps<'div'>, 'className' | 'children'> {
  /** Lead before the citations, e.g. "Source" or "Sources". */
  label?: ReactNode;
  /** The citations: one or more `<Citation />`. */
  children?: ReactNode;
  /** The passage cited, shown as a quote under the citations. */
  quote?: ReactNode;
  /** A line under the box: how the source was matched, what to check. */
  note?: ReactNode;
  /** Trailing controls, e.g. a "Change" button. */
  actions?: ReactNode;
  /**
   * Nothing was found. `true` shows "No evidence found"; pass text to translate it. Replaces the
   * citations and the quote.
   */
  noEvidence?: boolean | ReactNode;
  /** With `noEvidence`: where this is usually found, e.g. "Usually in: the climate action plan". */
  hint?: ReactNode;
  className?: string;
}

/**
 * Anatomy: root[data-no-evidence] > row(label?, sources | empty, actions?) + quote? + note | hint?
 * Shows where an answer comes from, or that nothing was found. Never leave it out silently: an
 * answer without a source shows the no-evidence state (principle 10, absence of data is data).
 * Not in Figma. The quiet box of the subtle Banner, with the label style of Tag and the dashed
 * outline of the dashed Tag when nothing was found.
 */
export function EvidenceBox({
  label,
  children,
  quote,
  note,
  actions,
  noEvidence,
  hint,
  className,
  ...rest
}: EvidenceBoxProps) {
  const empty = noEvidence !== undefined && noEvidence !== false && noEvidence !== null;
  return (
    <div
      className={join(styles.root, className)}
      data-no-evidence={empty ? '' : undefined}
      {...rest}
    >
      <div className={styles.row}>
        {label ? <span className={styles.label}>{label}</span> : null}
        {empty ? (
          <span className={styles.empty}>
            <span className={styles.dash} aria-hidden>
              —
            </span>
            {noEvidence === true ? 'No evidence found' : noEvidence}
          </span>
        ) : (
          <span className={styles.sources}>{children}</span>
        )}
        {actions ? <span className={styles.actions}>{actions}</span> : null}
      </div>
      {quote && !empty ? <blockquote className={styles.quote}>{quote}</blockquote> : null}
      {empty && hint ? (
        <p className={styles.note}>{hint}</p>
      ) : note ? (
        <p className={styles.note}>{note}</p>
      ) : null}
    </div>
  );
}
