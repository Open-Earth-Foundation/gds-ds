import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import styles from './Checkbox.module.css';

export interface CheckboxProps extends Omit<
  ComponentProps<typeof BaseCheckbox.Root>,
  'className' | 'children'
> {
  /**
   * The visible label. It wraps the control, so the whole row is the hit area.
   * Leave it out only where the box stands alone, as in a table row, and pass `aria-label`.
   */
  children?: ReactNode;
  /** The layer it sits on. `inverse` on a dark panel. */
  on?: On;
  className?: string;
}

/**
 * Anatomy: label.root > box(indicator > check | dash) + text
 * Props as data attributes: data-on (root).
 * State from Base UI Checkbox.Root, on the box: data-checked, data-unchecked, data-indeterminate, data-disabled.
 */
export function Checkbox({
  children,
  on = 'default',
  indeterminate,
  className,
  ...rest
}: CheckboxProps) {
  return (
    <label className={join(styles.root, className)} data-on={on}>
      <BaseCheckbox.Root className={styles.box} indeterminate={indeterminate} {...rest}>
        <BaseCheckbox.Indicator className={styles.indicator}>
          {indeterminate ? (
            <span className={styles.dash} />
          ) : (
            <Icon name="check" className={styles.check} />
          )}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      {children != null && <span className={styles.text}>{children}</span>}
    </label>
  );
}
