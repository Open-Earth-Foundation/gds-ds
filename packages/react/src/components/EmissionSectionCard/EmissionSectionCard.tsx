import { Collapsible } from '@base-ui/react/collapsible';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { join } from '../../utils';
import styles from './EmissionSectionCard.module.css';

export type SectionCardHeadingLevel = 2 | 3 | 4;
export type EmissionSectionCardFigure = 'number' | 'muted';

type RootProps = Omit<ComponentProps<typeof Collapsible.Root>, 'className' | 'title' | 'render'>;

export interface EmissionSectionCardProps extends RootProps {
  /** The name of the section. It is the heading and the label of the button that opens the card. */
  title: ReactNode;
  /** A line under the title: where the figures come from, when they were imported. */
  meta?: ReactNode;
  /** A link after the meta line, usually `<Link>`. It sits beside the button, not inside it. */
  metaLink?: ReactNode;
  /** The figure of the section, already formatted for the locale. Shown when `figure` is `number`. */
  value?: ReactNode;
  /** The unit, set after the value. */
  unit?: ReactNode;
  /** `number` shows `value` and `unit`. `muted` shows `status` in place of a number. */
  figure?: EmissionSectionCardFigure;
  /** Words in place of a number, for example "Not estimated (NE)". Shown when `figure` is `muted`. */
  status?: ReactNode;
  /** The level of the heading that holds the title. */
  headingLevel?: SectionCardHeadingLevel;
  /** The message of a section with nothing in it. When given, it takes the place of `children`. */
  empty?: ReactNode;
  /** What to do about an empty section, usually `<Button variant="secondary" size="sm" arrow="right">`. */
  emptyAction?: ReactNode;
  /** The body, shown when the card is open: a table, a list of questions. */
  children?: ReactNode;
  className?: string;
}

export interface SectionCardFrameProps extends EmissionSectionCardProps {
  /** What leads the header, before the title. PlanSectionCard puts its status icon here. */
  leading?: ReactNode;
  /** What follows the title on its row. PlanSectionCard puts its tag here. */
  tag?: ReactNode;
}

/**
 * The card the section cards share. Not exported from the package: EmissionSectionCard is this frame as it
 * is, PlanSectionCard adds a status icon and a tag to it.
 * @internal
 */
export function SectionCardFrame({
  title,
  meta,
  metaLink,
  value,
  unit,
  figure = 'number',
  status,
  headingLevel = 3,
  empty,
  emptyAction,
  leading,
  tag,
  children,
  className,
  ...rest
}: SectionCardFrameProps) {
  const Heading = `h${headingLevel}` as const;
  const isEmpty = empty !== undefined && empty !== null && empty !== false;
  const showMeta = Boolean(meta) || Boolean(metaLink);
  const showFigure = figure === 'muted' ? Boolean(status) : value !== undefined && value !== null;

  return (
    <Collapsible.Root
      {...rest}
      className={join(styles.root, className)}
      data-figure={figure}
      data-empty={isEmpty ? '' : undefined}
    >
      <div className={styles.header}>
        {leading}
        <div className={styles.text}>
          <div className={styles.titleRow}>
            <Heading className={styles.heading}>
              <Collapsible.Trigger className={styles.trigger}>{title}</Collapsible.Trigger>
            </Heading>
            {tag}
          </div>
          {showMeta && (
            <p className={styles.meta}>
              {meta && <span>{meta}</span>}
              {metaLink && <span className={styles.metaLink}>{metaLink}</span>}
            </p>
          )}
        </div>
        {showFigure && (
          <p className={styles.figure}>
            {figure === 'muted' ? (
              <span className={styles.status}>{status}</span>
            ) : (
              <>
                <span className={styles.value}>{value}</span>
                {unit && <span className={styles.unit}>{unit}</span>}
              </>
            )}
          </p>
        )}
        <Icon name="chevron-down" className={styles.chevron} />
      </div>
      <Collapsible.Panel className={styles.panel}>
        <div className={styles.clip}>
          <div className={styles.body}>
            {isEmpty ? (
              <>
                <p className={styles.empty}>{empty}</p>
                {emptyAction && <div className={styles.emptyAction}>{emptyAction}</div>}
              </>
            ) : (
              children
            )}
          </div>
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

/**
 * Anatomy: root > header (text (title-row (heading > trigger) + meta? (the text + meta-link?)) + figure?
 * (value + unit? | status) + chevron) + panel > clip > body (children | empty + empty-action?).
 * Props as data attributes: data-figure, data-empty.
 * State from Base UI Collapsible: data-open and data-closed on the root, data-panel-open and aria-expanded
 * on the trigger. The open look is CSS on data-open.
 */
export function EmissionSectionCard(props: EmissionSectionCardProps) {
  return <SectionCardFrame {...props} />;
}
