import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentProps } from 'react';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import styles from './ConvertTrigger.module.css';

export interface ConvertTriggerProps extends Omit<
  ComponentProps<typeof BaseButton>,
  'className' | 'children' | 'aria-label'
> {
  /** What the button does, in words: "Convert the unit". It is the only name the button has. */
  'aria-label': string;
  className?: string;
}

/**
 * Anatomy: root (button) > the convert icon.
 * State from Base UI: data-disabled; data-popup-open and aria-expanded when it is a dialog trigger.
 * Hover and pressed are CSS. Focus: :focus-visible.
 */
export function ConvertTrigger({ className, ...rest }: ConvertTriggerProps) {
  return (
    <BaseButton className={join(styles.root, className)} {...rest}>
      <Icon name="convert" size="sm" />
    </BaseButton>
  );
}
