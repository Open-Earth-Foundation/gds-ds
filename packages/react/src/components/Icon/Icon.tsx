import type { SVGProps } from 'react';
import { ICONS } from '../../icons/generated';
import { join } from '../../utils';
import styles from './Icon.module.css';

export type IconName = keyof typeof ICONS;
export type IconSize = 'sm' | 'md' | 'lg';
/** Every icon name, in the order of the Figma component. */
export const iconNames = Object.keys(ICONS) as IconName[];

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name' | 'children'> {
  /** Which drawing. The names are the values of the Figma component's Name property. */
  name: IconName;
  /** `sm` 14, `md` 16, `lg` 28. For another size set width and height in a stylesheet. */
  size?: IconSize;
  /** Accessible name. Without it the icon is decoration and hidden from assistive technology. */
  label?: string;
}

/**
 * Anatomy: root (svg) > the drawing.
 * Props as data attributes: data-name, data-size.
 * Colour is the text colour of where it sits; the stroke stays 1.5 at every size.
 */
export function Icon({ name, size = 'md', label, className, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      focusable={false}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
      className={join(styles.root, className)}
      data-name={name}
      data-size={size}
    >
      {ICONS[name]}
    </svg>
  );
}
