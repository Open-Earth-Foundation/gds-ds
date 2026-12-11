import type { ComponentProps, ReactNode } from 'react';
import type { Tone } from '../../tones';
import { join } from '../../utils';
import styles from './StatusNode.module.css';

/**
 * How the node is drawn says where the thing stands (brand guideline, chart styles):
 * `complete` is a fill with a glow (growth, scale, completion), `highlight` the same on a tint with an outline
 * (the one to look at), `stagnant` an outline only, `pending` a dashed outline (pending or being worked on).
 */
export type StatusNodeState = 'complete' | 'highlight' | 'stagnant' | 'pending';

export interface StatusNodeProps extends Omit<ComponentProps<'span'>, 'className'> {
  tone?: Tone;
  state?: StatusNodeState;
  size?: 'sm' | 'md' | 'lg';
  /** A word or two saying what the state means: "Approved", "No report". */
  caption?: ReactNode;
  /**
   * `inside` (default) holds about ten characters; a longer caption ends in an ellipsis there, so put it `below`.
   * A small node always has its caption below.
   */
  captionPlacement?: 'inside' | 'below';
  className?: string;
}

/**
 * Anatomy: root > disc(value, caption?) + caption? (under the disc when size is sm or captionPlacement is below)
 * Props as data attributes: data-tone, data-state, data-size.
 * The caption carries the meaning; fill, outline and glow only repeat it (principle 5).
 */
export function StatusNode({
  tone = 'navy',
  state = 'complete',
  size = 'md',
  caption,
  captionPlacement = 'inside',
  className,
  children,
  ...rest
}: StatusNodeProps) {
  const below = size === 'sm' || captionPlacement === 'below';
  return (
    <span
      className={join(styles.root, className)}
      data-tone={tone}
      data-state={state}
      data-size={size}
      {...rest}
    >
      <span className={styles.disc}>
        <span className={styles.value}>{children}</span>
        {caption && !below && <span className={styles.caption}>{caption}</span>}
      </span>
      {caption && below && <span className={styles.below}>{caption}</span>}
    </span>
  );
}
