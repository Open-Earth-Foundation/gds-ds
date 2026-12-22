import { Collapsible } from '@base-ui/react/collapsible';
import { useId, useState } from 'react';
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import { Checkbox } from '../Checkbox/Checkbox';
import { Icon } from '../Icon/Icon';
import styles from './SelectableSectionCard.module.css';

export interface SelectableSectionCardProps extends Omit<
  ComponentProps<typeof Collapsible.Root>,
  'className' | 'title' | 'children' | 'render'
> {
  /** The name of the section. It also names the checkbox. */
  title: ReactNode;
  /** A line under the title: what the section holds, or why it is not reported. */
  meta?: ReactNode;
  /** The figure of the section, already formatted. */
  value?: ReactNode;
  /** The unit after the figure. Written as it reads; the style sets capitals. */
  unit?: ReactNode;
  /** Whether the section is chosen. Controlled. */
  selected?: boolean;
  /** Whether the section starts chosen. Uncontrolled. */
  defaultSelected?: boolean;
  /** Called when the user ticks or clears the checkbox. */
  onSelectedChange?: (selected: boolean) => void;
  /**
   * Whether the section has data to choose. `false` is Figma Availability=Not reported:
   * the checkbox is disabled, the card cannot open and `notReportedValue` takes the place of the figure.
   */
  available?: boolean;
  /** What stands in place of the figure when the section is not available, e.g. "Not estimated (NE)". */
  notReportedValue?: ReactNode;
  /** The layer the card sits on. `inverse` on a dark panel. Figma calls it Surface. */
  on?: On;
  /** The rows of the body: `SelectableSectionCard.SubRow`. */
  children?: ReactNode;
  className?: string;
}

export interface SelectableSectionCardSubRowProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  /** What the row is, e.g. a sub-sector. */
  name: ReactNode;
  /** Its figure or its notation key, already formatted. */
  value: ReactNode;
}

/**
 * Anatomy: root > head(checkbox + trigger(text(title + meta) + value(figure + unit) + chevron)) + panel(clip(body > sub-rows))
 * Not available: root > head(checkbox + summary(text(title + meta) + not-reported)).
 * Props as data attributes: data-on, data-selected, data-available.
 * State from Base UI Collapsible: data-open / data-closed (root, panel), data-panel-open (trigger).
 * Hover and focus are CSS. The checkbox and the trigger are siblings: neither holds the other.
 */
function Root({
  title,
  meta,
  value,
  unit,
  selected,
  defaultSelected = false,
  onSelectedChange,
  available = true,
  notReportedValue,
  on = 'default',
  children,
  className,
  ...rest
}: SelectableSectionCardProps) {
  const id = useId();
  const titleId = `${id}-title`;
  const metaId = `${id}-meta`;
  const reasonId = `${id}-reason`;
  const [ownSelected, setOwnSelected] = useState(defaultSelected);
  // A section with no data cannot be chosen, whatever the application passes.
  const isSelected = available && (selected ?? ownSelected);

  const text = (
    <span className={styles.text}>
      <span className={styles.title} id={titleId}>
        {title}
      </span>
      {meta != null && (
        <span className={styles.meta} id={metaId}>
          {meta}
        </span>
      )}
    </span>
  );
  // The reason the checkbox is disabled: the not-reported value, then the meta line.
  const reason =
    [notReportedValue != null && reasonId, meta != null && metaId].filter(Boolean).join(' ') ||
    undefined;

  return (
    <Collapsible.Root
      {...rest}
      className={join(styles.root, className)}
      data-on={on}
      data-selected={isSelected ? '' : undefined}
      data-available={available ? '' : undefined}
    >
      <div className={styles.head}>
        <Checkbox
          className={styles.checkbox}
          on={on}
          checked={isSelected}
          disabled={!available}
          aria-labelledby={titleId}
          aria-describedby={available ? undefined : reason}
          onCheckedChange={(checked) => {
            if (selected === undefined) setOwnSelected(checked);
            onSelectedChange?.(checked);
          }}
        />
        {available ? (
          <Collapsible.Trigger className={styles.trigger}>
            {text}
            {(value != null || unit != null) && (
              <span className={styles.value}>
                {value != null && <span className={styles.figure}>{value}</span>}
                {unit != null && <span className={styles.unit}>{unit}</span>}
              </span>
            )}
            <Icon name="chevron-down" className={styles.chevron} />
          </Collapsible.Trigger>
        ) : (
          <div className={styles.summary}>
            {text}
            {notReportedValue != null && (
              <span className={styles.notReported} id={reasonId}>
                {notReportedValue}
              </span>
            )}
          </div>
        )}
      </div>
      {available && (
        <Collapsible.Panel className={styles.panel}>
          <div className={styles.clip}>
            <dl className={styles.body}>{children}</dl>
          </div>
        </Collapsible.Panel>
      )}
    </Collapsible.Root>
  );
}

/**
 * One row of the body: a name and its value.
 * Anatomy: sub-row (div) > name (dt) + value (dd). It takes its layer from the card it sits in.
 */
function SubRow({ name, value, className, ...rest }: SelectableSectionCardSubRowProps) {
  return (
    <div {...rest} className={join(styles.subRow, className)}>
      <dt className={styles.subRowName}>{name}</dt>
      <dd className={styles.subRowValue}>{value}</dd>
    </div>
  );
}

export const SelectableSectionCard = Object.assign(Root, { SubRow });
