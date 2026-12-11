import type { CSSProperties, ComponentProps } from 'react';
import type { BackdropTone } from '../../tones';
import { join } from '../../utils';
import styles from './Backdrop.module.css';

type RootProps = Omit<ComponentProps<'div'>, 'className'> & { className?: string };
type ShapeProps = Omit<ComponentProps<'span'>, 'className' | 'children'> & {
  /** One of the brand's core colours. */
  tone?: BackdropTone;
  /** Where the shape's centre is, from the backdrop's left and top edges: any CSS length or percentage. */
  x?: string;
  y?: string;
  /** The shape's diameter: a CSS length (not a percentage, because the halo's blur is a share of it). */
  size?: string;
  className?: string;
};

const place = ({ x, y, size, style }: Pick<ShapeProps, 'x' | 'y' | 'size' | 'style'>) =>
  ({
    ...(x !== undefined && { '--backdrop-x': x }),
    ...(y !== undefined && { '--backdrop-y': y }),
    ...(size !== undefined && { '--backdrop-size': size }),
    ...style,
  }) as CSSProperties;

function Root({ className, ...rest }: RootProps) {
  return <div aria-hidden className={join(styles.root, className)} {...rest} />;
}
/** A soft blob of colour: a radial gradient from the hue to nothing. */
function Glow({ tone = 'yellow', x, y, size, style, className, ...rest }: ShapeProps) {
  return (
    <span
      className={join(styles.shape, styles.glow, className)}
      data-tone={tone}
      style={place({ x, y, size, style })}
      {...rest}
    />
  );
}
/** A large disc in the page colour with the brand's glow around it. */
function Halo({ tone = 'navy', x, y, size, style, className, ...rest }: ShapeProps) {
  return (
    <span
      className={join(styles.shape, styles.halo, className)}
      data-tone={tone}
      style={place({ x, y, size, style })}
      {...rest}
    />
  );
}
/** Three dashed circles, one inside the other: growth and progress. */
function Rings({ tone = 'green', x, y, size, style, className, ...rest }: ShapeProps) {
  return (
    <span
      className={join(styles.shape, styles.rings, className)}
      data-tone={tone}
      style={place({ x, y, size, style })}
      {...rest}
    >
      <span className={styles.ring} />
      <span className={styles.ring} />
    </span>
  );
}

/**
 * Anatomy: root > (glow | halo | rings(ring, ring))*
 * Decoration only: hidden from assistive technology, never the carrier of a meaning, never in the way of a click.
 * Put it first inside a positioned parent; it fills that parent and sits behind its content.
 */
export const Backdrop = { Root, Glow, Halo, Rings };
