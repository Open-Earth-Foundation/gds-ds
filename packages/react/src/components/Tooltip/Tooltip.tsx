import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { join } from '../../utils';
import styles from './Tooltip.module.css';

/** Where the caret sits on the bubble. `top` puts the bubble below the trigger. */
export type TooltipCaret = 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';

type Side = NonNullable<ComponentProps<typeof BaseTooltip.Positioner>['side']>;
type Align = NonNullable<ComponentProps<typeof BaseTooltip.Positioner>['align']>;

// The Figma Caret property names the edge of the bubble the caret is on. Base UI names the side of the
// trigger the bubble is on. They are opposites.
const PLACEMENT: Record<TooltipCaret, { side: Side; align: Align }> = {
  'top-start': { side: 'bottom', align: 'start' },
  'top-end': { side: 'bottom', align: 'end' },
  'bottom-start': { side: 'top', align: 'start' },
  'bottom-end': { side: 'top', align: 'end' },
};

// The caret keeps this distance from the corner of the bubble: space.inset.md in px. Base UI takes a number.
const CARET_INSET = 16;

export interface TooltipProps extends Omit<ComponentProps<typeof BaseTooltip.Root>, 'children'> {
  /** The short text. Tooltips never hold anything the user needs to act on. */
  content: ReactNode;
  /** The element that triggers it; must accept a ref and be focusable. */
  children: ReactElement;
  /**
   * Where the caret sits on the bubble: `top-start` and `top-end` put the bubble below the trigger,
   * `bottom-start` and `bottom-end` above it. The default is `bottom-start`: above the trigger, where a
   * tooltip was in 0.1.2. The bubble moves to the other side when there is no room.
   */
  caret?: TooltipCaret;
  /**
   * The side of the trigger the bubble is on, centred.
   * @deprecated Use `caret`. `side="top"` is `caret="bottom-start"`; `side="bottom"` is `caret="top-start"`.
   */
  side?: Side;
  className?: string;
}

/**
 * Anatomy: Root > Trigger(children) + Portal > positioner > root (Popup: content + caret (Arrow)).
 * State from Base UI: data-popup-open on the trigger; data-open, data-closed, data-side and data-align
 * on the positioner, the popup and the caret.
 * Wrap the app once in <TooltipProvider> for shared delays.
 */
export function Tooltip({ content, children, caret, side, className, ...rest }: TooltipProps) {
  const placement =
    caret || !side ? PLACEMENT[caret ?? 'bottom-start'] : { side, align: 'center' as const };
  return (
    <BaseTooltip.Root {...rest}>
      <BaseTooltip.Trigger render={children} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner
          side={placement.side}
          align={placement.align}
          arrowPadding={CARET_INSET}
          className={styles.positioner}
        >
          <BaseTooltip.Popup className={join(styles.root, className)}>
            {content}
            <BaseTooltip.Arrow className={styles.caret} />
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}

export const TooltipProvider = BaseTooltip.Provider;
