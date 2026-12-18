import type { SVGProps } from 'react';
import type { Tool } from '@open-earth-foundation/gds-tokens';
import { TOOL_ICONS } from '../../icons/generated';
import { join } from '../../utils';
import styles from './ToolIcon.module.css';

export type ToolIconTone = 'dark' | 'light' | 'accent';
export type ToolIconSize = 'sm' | 'md';

export interface ToolIconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Which tool's symbol. */
  tool: Tool;
  /**
   * Where it sits. `dark` on light grounds; `light` on the tool ground and on dark panels (a heavier
   * stroke); `accent` on a tile filled with the tool accent.
   */
  tone?: ToolIconTone;
  /** `md` 48, as drawn; `sm` 28, in the compact header. */
  size?: ToolIconSize;
  /** Accessible name. Without it the symbol is decoration. */
  label?: string;
}

/**
 * Anatomy: root (svg) > the drawing.
 * Props as data attributes: data-tool, data-tone, data-size.
 */
export function ToolIcon({
  tool,
  tone = 'dark',
  size = 'md',
  label,
  className,
  ...rest
}: ToolIconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      focusable={false}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
      className={join(styles.root, className)}
      data-tool={tool}
      data-tone={tone}
      data-size={size}
    >
      {TOOL_ICONS[tool]}
    </svg>
  );
}
