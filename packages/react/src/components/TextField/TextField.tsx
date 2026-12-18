import { Field } from '@base-ui/react/field';
import { Input } from '@base-ui/react/input';
import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import styles from './TextField.module.css';

export interface TextFieldProps extends Omit<ComponentProps<typeof Input>, 'className'> {
  /** The name of the field. Always given: it is the accessible name. */
  label: ReactNode;
  /**
   * Takes the label row off the screen and keeps the label for assistive technology.
   * For a field whose name is clear from what is next to it, such as a search box beside its button.
   */
  hideLabel?: boolean;
  /** At the end of the label row: a link or a text button, such as "Forgot password?". Not shown with `hideLabel`. */
  link?: ReactNode;
  /** Helper text under the field (Figma "Helper"). Shown when there is no error. */
  description?: ReactNode;
  /** Shown instead of the description; sets the field invalid. Not in Figma. */
  error?: ReactNode;
  /** Text after the value: a unit, a currency. Not in Figma. */
  suffix?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  /** The layer the field sits on. */
  on?: On;
  className?: string;
}

/**
 * Anatomy: field > label-row(label, link?) + control(input, suffix?) + help|error
 * Props as data attributes: data-on.
 * State on the field (Base UI Field.Root): data-invalid, data-disabled, data-focused, data-filled.
 */
export function TextField({
  label,
  hideLabel = false,
  link,
  description,
  error,
  suffix,
  required,
  disabled,
  name,
  on = 'default',
  className,
  ...input
}: TextFieldProps) {
  return (
    <Field.Root
      className={join(styles.root, className)}
      invalid={!!error}
      disabled={disabled}
      name={name}
      data-on={on}
    >
      <div className={styles.labelRow} data-hidden={hideLabel || undefined}>
        <Field.Label className={styles.label}>
          {label}
          {required ? (
            <>
              {' '}
              <span className={styles.required}>required</span>
            </>
          ) : null}
        </Field.Label>
        {link != null && !hideLabel ? <span className={styles.link}>{link}</span> : null}
      </div>
      <div className={styles.control}>
        <Input className={styles.input} required={required} {...input} />
        {suffix ? <span className={styles.suffix}>{suffix}</span> : null}
      </div>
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
