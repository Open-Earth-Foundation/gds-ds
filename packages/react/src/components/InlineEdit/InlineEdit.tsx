import { Input } from '@base-ui/react/input';
import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode, RefObject } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import { Button } from '../Button/Button';
import { ConfirmationBadge } from '../ConfirmationBadge/ConfirmationBadge';
import { Icon } from '../Icon/Icon';
import styles from './InlineEdit.module.css';

export type InlineEditWidth = 'fill' | 'hug';

export interface InlineEditProps {
  /** The name of the value. Always given: it is the accessible name. */
  label: ReactNode;
  /** Takes the label row off the screen and keeps the label for assistive technology. */
  hideLabel?: boolean;
  /** Next to the label: a `Tag` that says where the value comes from. Not shown with `hideLabel`. */
  tag?: ReactNode;
  /** The saved value. An empty string is no value yet (Figma "Empty"). */
  value?: string;
  defaultValue?: string;
  /** Called with the new value when the user saves: the Save button or Enter. */
  onSave?: (value: string) => void;
  /** Called when the user cancels: the Cancel button or Escape. */
  onCancel?: () => void;
  /** Whether the field is open for editing. Leave it out and the component opens and closes by itself. */
  editing?: boolean;
  defaultEditing?: boolean;
  onEditingChange?: (editing: boolean) => void;
  /** Shown while there is no value (Figma "Placeholder"). */
  placeholder?: ReactNode;
  /** Text after the value: a unit, the year of an estimate (Figma "Suffix"). */
  suffix?: ReactNode;
  /** Helper text under the value (Figma "Helper"). */
  description?: ReactNode;
  /** The label of the confirmation badge. Give it after a save and the badge shows (Figma "Saved"). */
  saved?: ReactNode;
  /** `fill` takes the width of its container. `hug` is as wide as its value. Editing always fills. */
  width?: InlineEditWidth;
  /** The value shows as plain text and cannot be edited (Figma "Read-only"). */
  readOnly?: boolean;
  /** Not in Figma. */
  disabled?: boolean;
  /** The layer it sits on. Not in Figma. */
  on?: On;
  /** The text of the two buttons and of the hint read before the label: the app passes its language. */
  saveLabel?: ReactNode;
  cancelLabel?: ReactNode;
  editLabel?: string;
  className?: string;
}

/**
 * Anatomy: root > label-row(label, tag?, badge?) + display(value, edit-icon?, suffix?) | editor(field(input, suffix?), save, cancel) + help
 * Props as data attributes: data-on, data-width, data-editing, data-empty, data-readonly, data-disabled.
 * Keyboard: Enter or Space on the value opens the field; Enter saves; Escape cancels. Focus goes to the
 * input when the field opens and back to the value when it closes.
 */
export function InlineEdit({
  label,
  hideLabel = false,
  tag,
  value: valueProp,
  defaultValue = '',
  onSave,
  onCancel,
  editing: editingProp,
  defaultEditing = false,
  onEditingChange,
  placeholder,
  suffix,
  description,
  saved,
  width = 'fill',
  readOnly = false,
  disabled = false,
  on = 'default',
  saveLabel = 'Save',
  cancelLabel = 'Cancel',
  editLabel = 'Edit',
  className,
}: InlineEditProps) {
  const id = useId();
  const [ownValue, setOwnValue] = useState(defaultValue);
  const [ownEditing, setOwnEditing] = useState(defaultEditing);
  const value = valueProp ?? ownValue;
  const editing = (editingProp ?? ownEditing) && !readOnly && !disabled;
  const empty = value === '';

  const display = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  // Focus moves only after something the user did here, never when the component first shows.
  const focusNext = useRef(false);
  useEffect(() => {
    if (!focusNext.current) return;
    focusNext.current = false;
    if (editing) {
      input.current?.focus();
      input.current?.select();
    } else {
      display.current?.focus();
    }
  }, [editing]);

  const setEditing = (next: boolean) => {
    focusNext.current = true;
    setOwnEditing(next);
    onEditingChange?.(next);
  };
  const save = (draft: string) => {
    setOwnValue(draft);
    onSave?.(draft);
    setEditing(false);
  };
  const cancel = () => {
    onCancel?.();
    setEditing(false);
  };

  return (
    <div
      role="group"
      aria-labelledby={`${id}-label`}
      className={join(styles.root, className)}
      data-on={on}
      data-width={width}
      data-editing={editing || undefined}
      data-empty={empty || undefined}
      data-readonly={readOnly || undefined}
      data-disabled={disabled || undefined}
    >
      <div className={styles.labelRow} data-hidden={hideLabel || undefined}>
        <span id={`${id}-label`} className={styles.label}>
          {label}
        </span>
        {tag != null && !hideLabel ? tag : null}
        {saved != null && !editing ? <ConfirmationBadge>{saved}</ConfirmationBadge> : null}
      </div>
      {editing ? (
        <Editor
          inputRef={input}
          initial={value}
          labelledBy={`${id}-label`}
          describedBy={description ? `${id}-help` : undefined}
          suffix={suffix}
          on={on}
          saveLabel={saveLabel}
          cancelLabel={cancelLabel}
          onSave={save}
          onCancel={cancel}
        />
      ) : readOnly ? (
        <span className={styles.display}>
          <span className={styles.value}>{empty ? placeholder : value}</span>
          {suffix != null && <span className={styles.suffix}>{suffix}</span>}
        </span>
      ) : (
        <button
          ref={display}
          type="button"
          className={styles.display}
          disabled={disabled}
          aria-labelledby={`${id}-edit ${id}-label ${id}-value`}
          aria-describedby={description ? `${id}-help` : undefined}
          onClick={() => setEditing(true)}
        >
          <span id={`${id}-edit`} hidden>
            {editLabel}
          </span>
          <span id={`${id}-value`} className={styles.content}>
            <span className={styles.value}>{empty ? placeholder : value}</span>
            {empty && <Icon name="edit" className={styles.editIcon} />}
            {suffix != null && <span className={styles.suffix}>{suffix}</span>}
          </span>
        </button>
      )}
      {description ? (
        <p id={`${id}-help`} className={styles.help}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

interface EditorProps {
  inputRef: RefObject<HTMLInputElement | null>;
  initial: string;
  labelledBy: string;
  describedBy?: string;
  suffix?: ReactNode;
  on: On;
  saveLabel: ReactNode;
  cancelLabel: ReactNode;
  onSave: (draft: string) => void;
  onCancel: () => void;
}

/** The open field. It holds the draft, so a new edit always starts from the saved value. */
function Editor({
  inputRef,
  initial,
  labelledBy,
  describedBy,
  suffix,
  on,
  saveLabel,
  cancelLabel,
  onSave,
  onCancel,
}: EditorProps) {
  const [draft, setDraft] = useState(initial);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      // Escape closes this field only, not the dialog or drawer it may sit in.
      event.stopPropagation();
      event.preventDefault();
      onCancel();
    } else if (event.key === 'Enter' && event.target === inputRef.current) {
      event.preventDefault();
      onSave(draft);
    }
  };
  return (
    <div className={styles.editor} onKeyDown={onKeyDown}>
      <div className={styles.field}>
        <Input
          ref={inputRef}
          className={styles.input}
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        {suffix != null && <span className={styles.suffix}>{suffix}</span>}
      </div>
      <Button size="sm" on={on} className={styles.save} onClick={() => onSave(draft)}>
        {saveLabel}
      </Button>
      <Button size="sm" variant="secondary" on={on} className={styles.cancel} onClick={onCancel}>
        {cancelLabel}
      </Button>
    </div>
  );
}
