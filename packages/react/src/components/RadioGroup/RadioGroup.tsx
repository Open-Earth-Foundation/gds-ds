import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import styles from './RadioGroup.module.css';

export interface RadioGroupProps extends Omit<ComponentProps<typeof BaseRadioGroup>, 'className'> {
  /** The group's label. It is shown above the options and names the group. */
  label: ReactNode;
  /** The layer the group sits on. `inverse` on a dark panel. Every Radio inside follows it. */
  on?: On;
  className?: string;
}

/**
 * Anatomy: root[role=radiogroup] > legend + Radio*
 * Each Radio: label.item > control(indicator) + text
 * Props as data attributes: data-on (root).
 * State from Base UI Radio.Root, on the control: data-checked, data-unchecked, data-disabled.
 */
export function RadioGroup({
  label,
  on = 'default',
  className,
  children,
  ...rest
}: RadioGroupProps) {
  const labelId = useId();
  return (
    <BaseRadioGroup
      aria-labelledby={labelId}
      {...rest}
      className={join(styles.root, className)}
      data-on={on}
    >
      <span id={labelId} className={styles.legend}>
        {label}
      </span>
      {children}
    </BaseRadioGroup>
  );
}

export interface RadioProps extends Omit<
  ComponentProps<typeof BaseRadio.Root>,
  'className' | 'children'
> {
  /** The option's label. It wraps the control, so the whole row is the hit area. */
  children: ReactNode;
  className?: string;
}

/** One option of a RadioGroup. It takes its layer from the group. */
export function Radio({ children, className, ...rest }: RadioProps) {
  return (
    <label className={join(styles.item, className)}>
      <BaseRadio.Root className={styles.control} {...rest}>
        <BaseRadio.Indicator className={styles.indicator} />
      </BaseRadio.Root>
      <span className={styles.text}>{children}</span>
    </label>
  );
}
