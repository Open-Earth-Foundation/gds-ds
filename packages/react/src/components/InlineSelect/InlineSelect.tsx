import { Field } from '@base-ui/react/field';
import { Select as BaseSelect } from '@base-ui/react/select';
import { useMemo } from 'react';
import type { ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import { SelectGroup, SelectOption, SelectPopup, selectItems } from '../Select/Select';
import styles from './InlineSelect.module.css';

export type InlineSelectWidth = 'fill' | 'hug';

export interface InlineSelectProps<Value = string> {
  /** The name of the value. Always given: it is the accessible name. */
  label: ReactNode;
  /** Takes the label row off the screen and keeps the label for assistive technology. */
  hideLabel?: boolean;
  /** Next to the label: a `Tag` that says where the value comes from. Not shown with `hideLabel`. */
  tag?: ReactNode;
  /** Shown while nothing is chosen (Figma "Placeholder"). */
  placeholder?: ReactNode;
  /** Helper text under the value (Figma "Helper"). */
  description?: ReactNode;
  /** `fill` takes the width of its container. `hug` is as wide as its value. */
  width?: InlineSelectWidth;
  /** The chosen value. `null` is nothing chosen. */
  value?: Value | null;
  defaultValue?: Value | null;
  onValueChange?: (value: Value | null) => void;
  /** Whether the list is open. Leave it out and the select opens and closes by itself. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The name the value is sent under in a form. */
  name?: string;
  required?: boolean;
  /** The value shows as plain text and cannot be changed (Figma "Read-only"). */
  readOnly?: boolean;
  /** Not in Figma. */
  disabled?: boolean;
  /** The layer the select sits on. The list it opens is on the same layer. Not in Figma. */
  on?: On;
  /** `InlineSelect.Option` and `InlineSelect.Group`: the options of `Select`. */
  children?: ReactNode;
  className?: string;
}

/**
 * Anatomy: field > label-row(label, tag?) + trigger(value, chevron) + help; the list is `SelectPopup`.
 * Props as data attributes: data-on, data-width.
 * State on the field (Base UI Field.Root): data-disabled, data-focused, data-filled.
 * State on the trigger (Base UI Select.Trigger): data-popup-open, data-placeholder, data-readonly.
 */
export function InlineSelect<Value = string>({
  label,
  hideLabel = false,
  tag,
  placeholder,
  description,
  width = 'fill',
  name,
  readOnly = false,
  disabled,
  open,
  on = 'default',
  className,
  children,
  ...root
}: InlineSelectProps<Value>) {
  const items = useMemo(() => selectItems(children), [children]);
  return (
    <Field.Root
      className={join(styles.root, className)}
      disabled={disabled}
      name={name}
      data-on={on}
      data-width={width}
    >
      {/* Base UI lets a read-only select open so its list can be read. Here read-only is plain text. */}
      <BaseSelect.Root<Value>
        items={items}
        readOnly={readOnly}
        open={readOnly ? false : open}
        {...root}
      >
        <div className={styles.labelRow} data-hidden={hideLabel || undefined}>
          <BaseSelect.Label className={styles.label}>{label}</BaseSelect.Label>
          {tag != null && !hideLabel ? tag : null}
        </div>
        <BaseSelect.Trigger className={styles.trigger}>
          <BaseSelect.Value className={styles.value} placeholder={placeholder} />
          <BaseSelect.Icon className={styles.chevron}>
            <Icon name="chevron-down" />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>
        <SelectPopup on={on} className={styles.positioner}>
          {children}
        </SelectPopup>
      </BaseSelect.Root>
      {description ? (
        <Field.Description className={styles.help}>{description}</Field.Description>
      ) : null}
    </Field.Root>
  );
}

InlineSelect.Option = SelectOption;
InlineSelect.Group = SelectGroup;
