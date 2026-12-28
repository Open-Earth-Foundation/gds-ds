import { Menu as BaseMenu } from '@base-ui/react/menu';
import { tools as allTools, toolNames } from '@open-earth-foundation/gds-tokens';
import type { Tool } from '@open-earth-foundation/gds-tokens';
import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import { ToolIcon } from '../ToolIcon/ToolIcon';
import { ToolSwitcherPanel } from './ToolSwitcherPanel';
import styles from './ToolSwitcher.module.css';

export interface ToolSwitcherItem {
  /** Which tool. */
  tool: Tool;
  /** The tool's name as written. Without it, the name in `toolNames`. */
  label?: string;
  /** Where the tool lives. With it the item is a link; without it the item calls `onToolChange`. */
  href?: string;
  /** One line that says what the tool is for. Shown by `view="panel"`. */
  description?: ReactNode;
  /** Where the user stands in the tool, in a few words: "Draft · 2 of 6", "Published". Shown by `view="panel"`. */
  status?: ReactNode;
}

export interface ToolSwitcherHome {
  /** What the row says: "Back to Riverton’s home". Without it, the name of `digital-service`. */
  label?: ReactNode;
  /** The line under it. */
  description?: ReactNode;
  /** Where the home lives. With it the row is a link; without it the row calls `onToolChange`. */
  href?: string;
}

type RootProps = ComponentProps<typeof BaseMenu.Root>;

export interface ToolSwitcherProps extends Omit<
  ComponentProps<typeof BaseMenu.Trigger>,
  'children' | 'className' | 'render'
> {
  /** The tool you are in. The pill shows its name and the list marks it. */
  tool: Tool;
  /**
   * What the pill opens. `list` is a dropdown with the names. `panel` is "Your apps", the panel of the final
   * screens: a card for each tool, and the row home under them for `digital-service`.
   * @default 'list'
   */
  view?: 'list' | 'panel';
  /** The tools in the list, in order. Without it, all seven with their names. */
  tools?: ToolSwitcherItem[];
  /** Called with the tool picked from the list, for items without `href`. Picking the current tool does not call it. */
  onToolChange?: (tool: Tool) => void;
  /**
   * What the control does. The name of the pill is this and the current tool: "Switch tool: Report".
   * The list takes the same name.
   */
  'aria-label'?: string;
  /**
   * The round button with the grid icon only, as `CompactHeader` shows it. The name stays the same.
   * @default false
   */
  compact?: boolean;
  /** `view="panel"`: the row that leads back to the service's home. It wins over a `digital-service` item in `tools`. */
  home?: ToolSwitcherHome;
  /**
   * `view="panel"`: the title of the panel.
   * @default 'Your apps'
   */
  heading?: ReactNode;
  /** `view="panel"`: the line above the title that says where you are: "Digital Service · Riverton". */
  context?: ReactNode;
  /**
   * `view="panel"`: accessible name of the close button.
   * @default 'Close'
   */
  closeLabel?: string;
  /** Whether the list is open. With it the parent owns the state; pair it with `onOpenChange`. */
  open?: RootProps['open'];
  /** Whether the list is open at first. */
  defaultOpen?: RootProps['defaultOpen'];
  /** Called when the list opens or closes. */
  onOpenChange?: RootProps['onOpenChange'];
  className?: string;
}

const DEFAULT_ITEMS: ToolSwitcherItem[] = allTools.map((tool) => ({ tool }));

/** The pill in the top bar that names the tool you are in, and opens a list or a panel of the others. */
export function ToolSwitcher({
  view = 'list',
  tools = DEFAULT_ITEMS,
  'aria-label': ariaLabel = 'Switch tool',
  home,
  heading,
  context,
  closeLabel,
  ...rest
}: ToolSwitcherProps) {
  const shared = { ...rest, tools, 'aria-label': ariaLabel };
  return view === 'panel' ? (
    <ToolSwitcherPanel
      {...shared}
      home={home}
      heading={heading}
      context={context}
      closeLabel={closeLabel}
    />
  ) : (
    <ToolSwitcherList {...shared} />
  );
}

/**
 * Anatomy: Root > root (Trigger: icon + label + chevron) + Portal > positioner > menu (Popup) >
 * item[data-current]* (ToolIcon + item-label + check?).
 * State from Base UI: data-popup-open on the root (Figma State=Open); data-open, data-closed and data-side on
 * the positioner and the menu; data-highlighted on the item under the pointer or the arrow keys.
 * Props as data attributes: data-tool and data-compact on the root, data-current on the item of the current tool.
 * The pill sits on the tool ground. The list is a floating panel on the default layer.
 */
function ToolSwitcherList({
  tool,
  tools = DEFAULT_ITEMS,
  onToolChange,
  'aria-label': ariaLabel,
  compact = false,
  open,
  defaultOpen,
  onOpenChange,
  className,
  ...rest
}: ToolSwitcherProps) {
  const name = (item: ToolSwitcherItem) => item.label ?? toolNames[item.tool];
  const current = tools.find((item) => item.tool === tool);
  const currentName = current ? name(current) : toolNames[tool];

  return (
    <BaseMenu.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <BaseMenu.Trigger
        {...rest}
        className={join(styles.root, className)}
        aria-label={`${ariaLabel}: ${currentName}`}
        data-tool={tool}
        data-compact={compact ? '' : undefined}
      >
        <span className={styles.icon}>
          <Icon name="grid" />
        </span>
        {!compact && (
          <>
            <span className={styles.label}>{currentName}</span>
            <span className={styles.chevron}>
              <Icon name="chevron-down" />
            </span>
          </>
        )}
      </BaseMenu.Trigger>
      <BaseMenu.Portal>
        <BaseMenu.Positioner side="bottom" align="start" className={styles.positioner}>
          <BaseMenu.Popup className={styles.menu} aria-label={ariaLabel}>
            {tools.map((item) => {
              const isCurrent = item.tool === tool;
              const content = (
                <>
                  <ToolIcon tool={item.tool} size="sm" />
                  <span className={styles.itemLabel}>{name(item)}</span>
                  {isCurrent && (
                    <span className={styles.check}>
                      <Icon name="check" />
                    </span>
                  )}
                </>
              );
              return item.href ? (
                <BaseMenu.LinkItem
                  key={item.tool}
                  href={item.href}
                  closeOnClick
                  className={styles.item}
                  aria-current={isCurrent ? 'page' : undefined}
                  data-current={isCurrent ? '' : undefined}
                  data-tool={item.tool}
                >
                  {content}
                </BaseMenu.LinkItem>
              ) : (
                <BaseMenu.Item
                  key={item.tool}
                  className={styles.item}
                  aria-current={isCurrent ? 'true' : undefined}
                  data-current={isCurrent ? '' : undefined}
                  data-tool={item.tool}
                  onClick={() => {
                    if (!isCurrent) onToolChange?.(item.tool);
                  }}
                >
                  {content}
                </BaseMenu.Item>
              );
            })}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}
