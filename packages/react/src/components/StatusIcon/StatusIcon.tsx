import type { SVGProps } from 'react';
import { join } from '../../utils';
import styles from './StatusIcon.module.css';

export type StatusIconStatus = 'complete' | 'in-progress' | 'not-started';

const NAMES: Record<StatusIconStatus, string> = {
  complete: 'Complete',
  'in-progress': 'In progress',
  'not-started': 'Not started',
};

export interface StatusIconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  status: StatusIconStatus;
  /**
   * Accessible name. Defaults to the status in words. Pass an empty string when the status is written
   * next to the icon, so it is not read twice.
   */
  label?: string;
}

/**
 * Anatomy: root (svg) > ring | half | disc + check.
 * Props as data attributes: data-status.
 * The status is told by shape: a dashed empty ring, a half-filled ring, a filled disc with a check.
 */
export function StatusIcon({ status, label, className, ...rest }: StatusIconProps) {
  const name = label ?? NAMES[status];
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      focusable={false}
      {...(name ? { role: 'img', 'aria-label': name } : { 'aria-hidden': true })}
      {...rest}
      className={join(styles.root, className)}
      data-status={status}
    >
      {status === 'complete' && (
        <>
          <circle className={styles.disc} cx="10" cy="10" r="10" />
          <path
            className={styles.check}
            d="M5.625 10.2188L8.6875 13.2812L14.375 6.71875"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {status === 'in-progress' && (
        <>
          <circle className={styles.ring} cx="10" cy="10" r="8" strokeWidth="1.5" />
          <path
            className={styles.half}
            d="M10 1.25C5.1675 1.25 1.25 5.1675 1.25 10C1.25 14.8325 5.1675 18.75 10 18.75V1.25Z"
          />
        </>
      )}
      {status === 'not-started' && (
        // Twelve dashes of 15 degrees, as Figma draws the ring, one centred at 3 o'clock.
        <circle
          className={styles.ring}
          cx="10"
          cy="10"
          r="8"
          strokeWidth="1.5"
          strokeDasharray="2.094 2.094"
          strokeDashoffset="1.047"
        />
      )}
    </svg>
  );
}
