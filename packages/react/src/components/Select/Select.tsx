import { Field } from '@base-ui/react/field';
import { Select as BaseSelect } from '@base-ui/react/select';
import { Children, Fragment, isValidElement, useMemo } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import styles from './Select.module.css';

export interface SelectOptionProps<Value = string> extends Omit<
  ComponentProps<typeof BaseSelect.Item>,
  'className' | 'value' | 'children'
> {
  /** What the field holds when this option is chosen. */
  value: Value;
  /** The label (Figma "Label"). It also shows in the field when the option is chosen. */
  children: ReactNode;
  /** A second line under the label (Figma "Description"). */
  description?: ReactNode;
  /** A short figure or note at the end of the row (Figma "Meta"). */
  meta?: ReactNode;
  /** The text typing jumps to. Give it when the label is not plain text. */
  label?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * One row of the list, the Figma "Menu item" at Size=Compact.
 * Anatomy: option > option-text(option-label, option-description?) + option-meta? + option-check (when selected)
 * State from Base UI: data-highlighted (hover and keyboard), data-selected, data-disabled.
 */
export function SelectOption<Value = string>({
  description,
  meta,
  className,
  children,
  ...rest
}: SelectOptionProps<Value>) {
  return (
    <BaseSelect.Item {...rest} className={join(styles.option, className)}>
      <span className={styles.optionText}>
        <BaseSelect.ItemText className={styles.optionLabel}>{children}</BaseSelect.ItemText>
        {description != null && <span className={styles.optionDescription}>{description}</span>}
      </span>
      {meta != null && <span className={styles.optionMeta}>{meta}</span>}
      <BaseSelect.ItemIndicator className={styles.optionCheck}>
        <Icon name="check" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}

export interface SelectGroupProps extends Omit<
  ComponentProps<typeof BaseSelect.Group>,
  'className'
> {
  /** The heading of the group (Figma "Menu section label"). It names the group. */
  label: ReactNode;
  className?: string;
}

/** A named set of options. Anatomy: group > group-label + the options. */
export function SelectGroup({ label, className, children, ...rest }: SelectGroupProps) {
  return (
    <BaseSelect.Group {...rest} className={join(styles.group, className)}>
      <BaseSelect.GroupLabel className={styles.groupLabel}>{label}</BaseSelect.GroupLabel>
      {children}
    </BaseSelect.Group>
  );
}

export interface SelectItem {
  value: unknown;
  label: ReactNode;
}

/**
 * Reads the options out of the children, so the field can show the label of the chosen value before
 * the list has been opened. It looks at `Select.Option`, `Select.Group` and fragments.
 */
export function selectItems(children: ReactNode, into: SelectItem[] = []): SelectItem[] {
  Children.forEach(children, (child) => {
    if (!isValidElement<{ value?: unknown; children?: ReactNode }>(child)) return;
    if (child.type === SelectOption) {
      into.push({ value: child.props.value, label: child.props.children });
    } else if (child.type === SelectGroup || child.type === Fragment) {
      selectItems(child.props.children, into);
    }
  });
  return into;
}

export interface SelectPopupProps {
  /** The layer the list is. The list is drawn outside its field, so it is told. */
  on?: On;
  /** A class on the positioner: the component that opens the list sets the gap and the width there. */
  className?: string;
  children?: ReactNode;
}

/**
 * The list a select opens, the Figma "Menu" at Type=Listbox. Portal, positioner and popup in one.
 * `Select` and `InlineSelect` share it. Props as data attributes: data-on.
 */
export function SelectPopup({ on = 'default', className, children }: SelectPopupProps) {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner
        className={join(styles.positioner, className)}
        side="bottom"
        align="start"
        alignItemWithTrigger={false}
      >
        <BaseSelect.Popup className={styles.popup} data-on={on}>
          {children}
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export interface SelectProps<Value = string> {
  /** The name of the field. Always given: it is the accessible name. */
  label: ReactNode;
  /** Takes the label row off the screen and keeps the label for assistive technology. */
  hideLabel?: boolean;
  /** At the end of the label row: a link or a text button. Not shown with `hideLabel`. */
  link?: ReactNode;
  /** Shown in the field while nothing is chosen (Figma "Placeholder"). */
  placeholder?: ReactNode;
  /** Helper text under the field (Figma "Helper"). Shown when there is no error. */
  description?: ReactNode;
  /** Shown instead of the description; sets the field invalid. Not in Figma. */
  error?: ReactNode;
  /** The chosen value. `null` is nothing chosen. */
  value?: Value | null;
  defaultValue?: Value | null;
  onValueChange?: (value: Value | null) => void;
  /** Whether the list is open. Leave it out and the field opens and closes by itself. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The name the value is sent under in a form. */
  name?: string;
  required?: boolean;
  disabled?: boolean;
  /** The layer the field sits on. The list it opens is on the same layer. */
  on?: On;
  /** `Select.Option` and `Select.Group`. */
  children?: ReactNode;
  className?: string;
}

/**
 * Anatomy: field > label-row(label, link?) + trigger(value, chevron) + help|error; the list is `SelectPopup`.
 * Props as data attributes: data-on.
 * State on the field (Base UI Field.Root): data-invalid, data-disabled, data-focused, data-filled.
 * State on the trigger (Base UI Select.Trigger): data-popup-open, data-placeholder.
 */
export function Select<Value = string>({
  label,
  hideLabel = false,
  link,
  placeholder,
  description,
  error,
  name,
  required,
  disabled,
  on = 'default',
  className,
  children,
  ...root
}: SelectProps<Value>) {
  const items = useMemo(() => selectItems(children), [children]);
  return (
    <Field.Root
      className={join(styles.root, className)}
      invalid={!!error}
      disabled={disabled}
      name={name}
      data-on={on}
    >
      <BaseSelect.Root<Value> items={items} required={required} {...root}>
        <div className={styles.labelRow} data-hidden={hideLabel || undefined}>
          <BaseSelect.Label className={styles.label}>
            {label}
            {required ? (
              <>
                {' '}
                <span className={styles.required}>required</span>
              </>
            ) : null}
          </BaseSelect.Label>
          {link != null && !hideLabel ? <span className={styles.link}>{link}</span> : null}
        </div>
        <BaseSelect.Trigger className={styles.trigger}>
          <BaseSelect.Value className={styles.value} placeholder={placeholder} />
          <BaseSelect.Icon className={styles.chevron}>
            <Icon name="chevron-down" />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>
        <SelectPopup on={on} className={styles.offset}>
          {children}
        </SelectPopup>
      </BaseSelect.Root>
      {error ? (
        <Field.Error className={styles.error} match>
          {error}
        </Field.Error>
      ) : description ? (
        <Field.Description className={styles.help}>{description}</Field.Description>
      ) : null}
    </Field.Root>
  );
}

Select.Option = SelectOption;
Select.Group = SelectGroup;
