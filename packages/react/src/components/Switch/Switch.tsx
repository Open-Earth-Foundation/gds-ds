import { Switch as BaseSwitch } from '@base-ui/react/switch';
import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import styles from './Switch.module.css';

export interface SwitchProps extends Omit<
  ComponentProps<typeof BaseSwitch.Root>,
  'className' | 'children'
> {
  /**
   * The visible label. It wraps the control, so the whole row is the hit area.
   * Leave it out only where the switch stands alone, and pass `aria-label`.
   */
  children?: ReactNode;
  /** The layer it sits on. `inverse` on a dark panel. */
  on?: On;
  className?: string;
}

/**
 * Anatomy: label.root > track(thumb) + text
 * Props as data attributes: data-on (root).
 * State from Base UI Switch.Root, on the track and the thumb: data-checked, data-unchecked, data-disabled.
 */
export function Switch({ children, on = 'default', className, ...rest }: SwitchProps) {
  return (
    <label className={join(styles.root, className)} data-on={on}>
      <BaseSwitch.Root className={styles.track} {...rest}>
        <BaseSwitch.Thumb className={styles.thumb} />
      </BaseSwitch.Root>
      {children != null && <span className={styles.text}>{children}</span>}
    </label>
  );
}
