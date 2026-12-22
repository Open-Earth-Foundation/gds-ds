import { Progress } from '@base-ui/react/progress';
import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import styles from './ProgressBar.module.css';

type RootProps = Omit<
  ComponentProps<typeof Progress.Root>,
  'value' | 'children' | 'className' | 'render' | 'aria-label' | 'aria-labelledby'
>;

/** A progress bar always has a name: a label you can see, or one for assistive technology. */
type Name =
  | { label: ReactNode; 'aria-label'?: string; 'aria-labelledby'?: string }
  | { label?: undefined; 'aria-label': string; 'aria-labelledby'?: string }
  | { label?: undefined; 'aria-label'?: string; 'aria-labelledby': string };

export type ProgressBarProps = RootProps &
  Name & {
    /** How far along, from 0 to 100. With `min` and `max`, from `min` to `max`. */
    value: number;
    className?: string;
  };

/**
 * Anatomy: root (Progress.Root, role=progressbar) > label? + track > fill (Progress.Indicator).
 * State from Base UI: data-progressing, data-complete on the root, the track and the fill.
 * The fill follows the tool of the region (`data-gds-tool` on an ancestor).
 */
export function ProgressBar({
  value,
  label,
  className,
  min = 0,
  max = 100,
  ...rest
}: ProgressBarProps) {
  // A value outside the range is drawn and announced as the nearest end.
  const clamped = Math.min(max, Math.max(min, value));
  return (
    <Progress.Root
      {...rest}
      value={clamped}
      min={min}
      max={max}
      className={join(styles.root, className)}
    >
      {label != null && <Progress.Label className={styles.label}>{label}</Progress.Label>}
      <Progress.Track className={styles.track}>
        <Progress.Indicator className={styles.fill} />
      </Progress.Track>
    </Progress.Root>
  );
}
