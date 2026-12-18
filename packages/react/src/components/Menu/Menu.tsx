import { Menu as BaseMenu } from '@base-ui/react/menu';
import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import styles from './Menu.module.css';

/** The size of the rows. `regular` is a menu of actions; `compact` is the list a field opens. */
export type MenuSize = 'regular' | 'compact';

type PositionerProps = ComponentProps<typeof BaseMenu.Positioner>;

export type MenuPopupProps = Omit<ComponentProps<typeof BaseMenu.Popup>, 'className'> & {
  className?: string;
  /** The layer the menu is. `inverse` is a dark menu. */
  on?: On;
  /** The size of the rows. Figma "Size" of the Menu item: Regular for actions, Compact for a listbox. */
  size?: MenuSize;
  /** The side of the trigger the menu opens on. It moves to the other side when there is no room. */
  side?: PositionerProps['side'];
  /** How the menu lines up with the trigger along that side. */
  align?: PositionerProps['align'];
};

/**
 * The Figma "Menu": the floating surface. Portal, positioner and popup in one.
 * Props as data attributes: data-on, data-size.
 */
function Popup({
  className,
  on = 'default',
  size = 'regular',
  side = 'bottom',
  align = 'start',
  children,
  ...rest
}: MenuPopupProps) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner className={styles.positioner} side={side} align={align}>
        <BaseMenu.Popup
          {...rest}
          className={join(styles.root, className)}
          data-on={on}
          data-size={size}
        >
          {children}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

/** What every kind of row shows. `children` is the label. */
type ItemContent = {
  /** A second line under the label. */
  description?: ReactNode;
  /** A short figure or note at the end of the row. */
  meta?: ReactNode;
  /** An icon before the label. Decoration: the label names the row. */
  icon?: ReactNode;
};

function Content({
  icon,
  description,
  meta,
  children,
  check,
}: ItemContent & { children?: ReactNode; check?: ReactNode }) {
  return (
    <>
      {icon && (
        <span className={styles.icon} aria-hidden>
          {icon}
        </span>
      )}
      <span className={styles.text}>
        <span className={styles.label}>{children}</span>
        {description && <span className={styles.description}>{description}</span>}
      </span>
      {meta && <span className={styles.meta}>{meta}</span>}
      {check}
    </>
  );
}

export type MenuItemProps = Omit<ComponentProps<typeof BaseMenu.Item>, 'className'> &
  ItemContent & { className?: string };

/** The Figma "Menu item": one command. */
function Item({ className, icon, description, meta, children, ...rest }: MenuItemProps) {
  return (
    <BaseMenu.Item {...rest} className={join(styles.item, className)}>
      <Content icon={icon} description={description} meta={meta}>
        {children}
      </Content>
    </BaseMenu.Item>
  );
}

export type MenuRadioItemProps = Omit<ComponentProps<typeof BaseMenu.RadioItem>, 'className'> &
  ItemContent & { className?: string };

/** One choice of a `Menu.RadioGroup`. The one that is on has the selected ground and a check. */
function RadioItem({ className, icon, description, meta, children, ...rest }: MenuRadioItemProps) {
  return (
    <BaseMenu.RadioItem {...rest} className={join(styles.item, className)}>
      <Content
        icon={icon}
        description={description}
        meta={meta}
        check={
          <BaseMenu.RadioItemIndicator className={styles.check}>
            <Icon name="check" />
          </BaseMenu.RadioItemIndicator>
        }
      >
        {children}
      </Content>
    </BaseMenu.RadioItem>
  );
}

export type MenuCheckboxItemProps = Omit<
  ComponentProps<typeof BaseMenu.CheckboxItem>,
  'className'
> &
  ItemContent & { className?: string };

/** A setting that is on or off. When it is on it has the selected ground and a check. */
function CheckboxItem({
  className,
  icon,
  description,
  meta,
  children,
  ...rest
}: MenuCheckboxItemProps) {
  return (
    <BaseMenu.CheckboxItem {...rest} className={join(styles.item, className)}>
      <Content
        icon={icon}
        description={description}
        meta={meta}
        check={
          <BaseMenu.CheckboxItemIndicator className={styles.check}>
            <Icon name="check" />
          </BaseMenu.CheckboxItemIndicator>
        }
      >
        {children}
      </Content>
    </BaseMenu.CheckboxItem>
  );
}

export type MenuSectionLabelProps = Omit<
  ComponentProps<typeof BaseMenu.GroupLabel>,
  'className'
> & {
  className?: string;
};

/** The Figma "Menu section label": the heading of a `Menu.Group`. It names the group. */
function SectionLabel({ className, ...rest }: MenuSectionLabelProps) {
  return <BaseMenu.GroupLabel {...rest} className={join(styles.sectionLabel, className)} />;
}

/**
 * Anatomy: Root > Trigger + Popup(positioner > root(Group?(SectionLabel?, item*)))
 * item: icon? + text(label, description?) + meta? + check?
 * Props as data attributes: data-on, data-size on the popup.
 * State from Base UI: data-popup-open on the trigger; data-open, data-closed, data-side, data-align on
 * the popup; data-highlighted, data-disabled on a row; data-checked, data-unchecked on a radio or
 * checkbox row.
 * Root, Trigger, Group and RadioGroup are Base UI's; Trigger composes any element through `render`.
 */
export const Menu = {
  Root: BaseMenu.Root,
  Trigger: BaseMenu.Trigger,
  Popup,
  Item,
  Group: BaseMenu.Group,
  SectionLabel,
  RadioGroup: BaseMenu.RadioGroup,
  RadioItem,
  CheckboxItem,
};
