import { Button as BaseButton } from '@base-ui/react/button';
import { Input } from '@base-ui/react/input';
import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import styles from './InlineValue.module.css';

/** The value needs a name: its own words, or the ids of the visible text that names it. */
type Naming =
  | { 'aria-label': string; 'aria-labelledby'?: string }
  | { 'aria-label'?: string; 'aria-labelledby': string };

interface OwnProps extends Omit<
  ComponentProps<'span'>,
  'className' | 'children' | 'aria-label' | 'aria-labelledby' | 'onChange'
> {
  /** The saved value, already formatted: "407,6". Empty or absent shows the placeholder. */
  value?: string;
  /** The unit after the value: "TJ". */
  unit?: ReactNode;
  /** Shown when there is no value. English by default: pass a translated text. */
  placeholder?: string;
  /** Called with the text of the field on every change while it is edited. */
  onValueChange?: (draft: string) => void;
  /** Called with the text of the field when Enter is pressed. The application stores it and passes it back as `value`. */
  onSave?: (draft: string) => void;
  /** Called when Escape is pressed. The text typed is dropped. */
  onCancel?: () => void;
  /** Whether the field is open. Set it to open and close the field from outside, such as from a row's Save and Cancel. */
  editing?: boolean;
  /** Open at first, when `editing` is not set. */
  defaultEditing?: boolean;
  /** Called when the field opens (a press on the value) and closes (Enter, Escape). */
  onEditingChange?: (editing: boolean) => void;
  /** A plain figure that is never edited here. */
  readOnly?: boolean;
  /** A figure that can be edited, and is locked right now. */
  disabled?: boolean;
  /** In front of the value: a `ConvertTrigger`. Shown under the pointer, with focus and while editing. */
  convert?: ReactNode;
  /** The keyboard a touch device shows. */
  inputMode?: ComponentProps<'input'>['inputMode'];
  className?: string;
}
export type InlineValueProps = OwnProps & Naming;

/**
 * Anatomy: root > convert? + (value (button | span) > text(figure + unit | placeholder + edit icon)) | (input + unit)
 * State as data attributes: data-editing, data-focused, data-empty, data-readonly, data-disabled.
 * Hover is CSS. Enter saves, Escape cancels.
 */
export function InlineValue({
  value,
  unit,
  placeholder = 'Add value',
  onValueChange,
  onSave,
  onCancel,
  editing: editingProp,
  defaultEditing = false,
  onEditingChange,
  readOnly = false,
  disabled = false,
  convert,
  inputMode = 'decimal',
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  ...rest
}: InlineValueProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const textId = `${id}-text`;
  const unitId = `${id}-unit`;

  const saved = value ?? '';
  const empty = saved === '';
  const editable = !readOnly && !disabled;

  const [editingState, setEditingState] = useState(defaultEditing);
  const editing = editable && (editingProp ?? editingState);
  const [draft, setDraft] = useState(saved);
  const [focused, setFocused] = useState(false);

  // The field opens with the saved value in it, whoever opens it.
  const [wasEditing, setWasEditing] = useState(editing);
  if (editing !== wasEditing) {
    setWasEditing(editing);
    if (editing) setDraft(saved);
    else setFocused(false);
  }

  const rootRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const mounted = useRef(false);

  // Focus follows the field: into it when it opens, back to the value when it closes.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
      return;
    }
    const active = document.activeElement;
    if (!active || active === document.body || rootRef.current?.contains(active)) {
      buttonRef.current?.focus();
    }
  }, [editing]);

  const setEditing = (next: boolean) => {
    setEditingState(next);
    onEditingChange?.(next);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      onSave?.(draft);
      setEditing(false);
    } else if (event.key === 'Escape') {
      // The key closes the field, not the dialog or drawer the field sits in.
      event.stopPropagation();
      onCancel?.();
      setEditing(false);
    }
  };

  const text = empty ? (
    <span className={styles.text} id={textId}>
      <span className={styles.placeholder}>{placeholder}</span>
      {editable ? <Icon name="edit" /> : null}
    </span>
  ) : (
    <span className={styles.text} id={textId}>
      <span className={styles.figure}>{saved}</span>
      {unit != null ? <span className={styles.unit}>{unit}</span> : null}
    </span>
  );

  return (
    <span
      ref={rootRef}
      {...rest}
      className={join(styles.root, className)}
      data-editing={editing || undefined}
      data-focused={(editing && focused) || undefined}
      data-empty={empty || undefined}
      data-readonly={readOnly || undefined}
      data-disabled={disabled || undefined}
    >
      {ariaLabel != null && ariaLabelledby == null ? (
        <span id={labelId} hidden>
          {ariaLabel}
        </span>
      ) : null}
      {convert != null && editable ? <span className={styles.convert}>{convert}</span> : null}
      {editing ? (
        <>
          <Input
            ref={inputRef}
            className={styles.input}
            type="text"
            inputMode={inputMode}
            autoComplete="off"
            aria-label={ariaLabelledby == null ? ariaLabel : undefined}
            aria-labelledby={ariaLabelledby}
            aria-describedby={unit != null ? unitId : undefined}
            placeholder={placeholder}
            value={draft}
            onValueChange={(next) => {
              setDraft(next);
              onValueChange?.(next);
            }}
            onKeyDown={onKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          {unit != null ? (
            <span className={styles.unit} id={unitId}>
              {unit}
            </span>
          ) : null}
        </>
      ) : readOnly ? (
        <span className={styles.value}>{text}</span>
      ) : (
        <BaseButton
          ref={buttonRef}
          className={styles.value}
          disabled={disabled}
          aria-labelledby={`${ariaLabelledby ?? labelId} ${textId}`}
          onClick={() => setEditing(true)}
        >
          {text}
        </BaseButton>
      )}
    </span>
  );
}
