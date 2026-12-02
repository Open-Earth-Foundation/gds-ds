import type { ComponentProps } from 'react';
import type { Tone } from '../../tones';
import { join } from '../../utils';
import styles from './IconDisc.module.css';

export interface IconDiscProps extends Omit<ComponentProps<'span'>, 'className'> {
  /** The hue of the disc and its icon. Default `navy`. */
  tone?: Tone;
  /** `lg` is the brand's 48px disc with a 24px icon; `md` is 40px with 20px. */
  size?: 'md' | 'lg';
  className?: string;
}

/**
 * Anatomy: root > icon (the child)
 * Props as data attributes: data-tone, data-size.
 * Decoration by default: give it an `aria-label` only when the icon says something the text beside it does not.
 */
export function IconDisc({
  tone = 'navy',
  size = 'lg',
  className,
  children,
  ...rest
}: IconDiscProps) {
  return (
    <span
      className={join(styles.root, className)}
      data-tone={tone}
      data-size={size}
      aria-hidden={rest['aria-label'] ? undefined : true}
      {...rest}
    >
      {children}
    </span>
  );
}
