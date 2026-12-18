import type { SVGProps } from 'react';
import { LOGOS } from '../../icons/generated';
import { join } from '../../utils';
import styles from './Logo.module.css';

export type LogoSize = 's' | 'm';

export interface LogoProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** `m` 48 high, `s` 28 high. The two are separate lockups, not one drawing scaled. */
  size?: LogoSize;
  /** Accessible name. Pass an empty string where the logo sits inside a link that has its own name. */
  label?: string;
}

/**
 * Anatomy: root (svg) > the lockup: the GCoM mark and "Digital Service".
 * Props as data attributes: data-size.
 * Filled with the text colour of where it sits.
 */
export function Logo({
  size = 'm',
  label = 'GCoM Digital Service',
  className,
  ...rest
}: LogoProps) {
  const logo = LOGOS[size];
  return (
    <svg
      viewBox={`0 0 ${logo.width} ${logo.height}`}
      fill="currentColor"
      focusable={false}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
      className={join(styles.root, className)}
      data-size={size}
    >
      {logo.paths}
    </svg>
  );
}
