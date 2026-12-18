import { Children, useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import styles from './BoxExplainer.module.css';

export type BoxExplainerContainer = 'card' | 'plain';

const shown = (node: ReactNode) => node != null && node !== false && node !== '';

export interface BoxExplainerProps extends Omit<
  ComponentProps<'div'>,
  'title' | 'className' | 'children'
> {
  /** `card` stands on its own beside a chart card. `plain` sits inside a card, with a line at its start edge. */
  container?: BoxExplainerContainer;
  /** The small label at the top: what the figure is about. Written in sentence case; the style sets capitals. */
  eyebrow?: ReactNode;
  /** A mark above the title, usually `<Tag>`. */
  tag?: ReactNode;
  /** What the figure counts. */
  title?: ReactNode;
  /** The figure, already formatted for the locale. */
  value: ReactNode;
  /** The unit, set after the figure. */
  unit?: ReactNode;
  /** The change behind the figure, for example "1.521.000 → 1.478.000". */
  change?: ReactNode;
  /** A second line about the change, for example "−2,8% from 2025". */
  changeNote?: ReactNode;
  /** A sentence or two of context. In a card it stays at the bottom. */
  explanation?: ReactNode;
  className?: string;
}

/**
 * Anatomy: root > eyebrow? + figure (head (tag? + title?)? + value (number + unit?) + changes (change? + changeNote?)?) + explanation?
 * Props as data attributes: data-container.
 */
function BoxExplainerRoot({
  container = 'card',
  eyebrow,
  tag,
  title,
  value,
  unit,
  change,
  changeNote,
  explanation,
  className,
  ...rest
}: BoxExplainerProps) {
  return (
    <div {...rest} className={join(styles.root, className)} data-container={container}>
      {shown(eyebrow) && <p className={styles.eyebrow}>{eyebrow}</p>}
      <div className={styles.figure}>
        {(shown(tag) || shown(title)) && (
          <div className={styles.head}>
            {shown(tag) && <div className={styles.tag}>{tag}</div>}
            {shown(title) && <p className={styles.title}>{title}</p>}
          </div>
        )}
        <p className={styles.value}>
          <span className={styles.number}>{value}</span>
          {shown(unit) && <span className={styles.unit}>{unit}</span>}
        </p>
        {(shown(change) || shown(changeNote)) && (
          <div className={styles.changes}>
            {shown(change) && <p className={styles.change}>{change}</p>}
            {shown(changeNote) && <p className={styles.change}>{changeNote}</p>}
          </div>
        )}
      </div>
      {shown(explanation) && <p className={styles.explanation}>{explanation}</p>}
    </div>
  );
}

export interface BoxExplainerBadgesProps extends Omit<ComponentProps<'div'>, 'className'> {
  /** `card` stands on its own. `plain` sits inside a card, with a line at its start edge. */
  container?: BoxExplainerContainer;
  /** The small label at the top. It also names the list. */
  eyebrow?: ReactNode;
  /** The badges, one `BadgeItem` each. Every child becomes a list item. */
  children: ReactNode;
  /** A sentence or two under the list. */
  explanation?: ReactNode;
  /** Where to read more, usually `<Link variant="arrow">`. */
  link?: ReactNode;
  className?: string;
}

/**
 * Anatomy: root > eyebrow? + badges (ul) > badge (li) + footer (explanation? + link?)?
 * Props as data attributes: data-container.
 */
function BoxExplainerBadges({
  container = 'card',
  eyebrow,
  children,
  explanation,
  link,
  className,
  ...rest
}: BoxExplainerBadgesProps) {
  const eyebrowId = useId();
  const hasEyebrow = shown(eyebrow);
  return (
    <div {...rest} className={join(styles.root, className)} data-container={container}>
      {hasEyebrow && (
        <p id={eyebrowId} className={styles.eyebrow}>
          {eyebrow}
        </p>
      )}
      {/* The list has no markers, and Safari then drops the list role: say it. */}
      <ul
        role="list"
        className={styles.badges}
        aria-labelledby={hasEyebrow ? eyebrowId : undefined}
      >
        {Children.toArray(children).map((child, index) => (
          <li key={index} className={styles.badge}>
            {child}
          </li>
        ))}
      </ul>
      {(shown(explanation) || shown(link)) && (
        <div className={styles.footer}>
          {shown(explanation) && <p className={styles.explanation}>{explanation}</p>}
          {shown(link) && <div className={styles.link}>{link}</div>}
        </div>
      )}
    </div>
  );
}

export const BoxExplainer = Object.assign(BoxExplainerRoot, { Badges: BoxExplainerBadges });
