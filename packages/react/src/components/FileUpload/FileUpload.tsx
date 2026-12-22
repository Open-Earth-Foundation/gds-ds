import { useId, useRef, useState } from 'react';
import type { ChangeEvent, ComponentProps, DragEvent, ReactNode } from 'react';
import { UploadIcon } from '../../icons';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import styles from './FileUpload.module.css';

/** Why a file was not accepted. */
export type FileRejectionReason = 'type' | 'size' | 'count';

export interface FileRejection {
  file: File;
  reason: FileRejectionReason;
}

export interface FileUploadDropzoneProps {
  /** The call to action, e.g. "Click or drag to upload your documents". Names the file input. */
  label: ReactNode;
  /** Formats and size, e.g. "PDF · up to 20 MB". */
  description?: ReactNode;
  /** Shown instead of the description; sets the dropzone invalid. */
  error?: ReactNode;
  /** Same syntax as the input's `accept`: extensions (`.pdf`), MIME types, or `image/*`. */
  accept?: string;
  /** Largest file accepted, in bytes. */
  maxSize?: number;
  /** Accept several files at once. One file by default, as on a native file input. */
  multiple?: boolean;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
  /**
   * Called with every pick or drop, split into the files that pass `accept`, `maxSize` and
   * `multiple`, and the ones that don't, each with its reason. The component keeps no list.
   */
  onFiles: (accepted: File[], rejected: FileRejection[]) => void;
}

function matchesAccept(file: File, accept: string | undefined): boolean {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(',')
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith('.')) return name.endsWith(rule);
      if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
      return type === rule;
    });
}

/** Splits files into accepted and rejected, the same way the dropzone does. */
export function sortFiles(
  files: File[],
  { accept, maxSize, multiple }: Pick<FileUploadDropzoneProps, 'accept' | 'maxSize' | 'multiple'>,
): { accepted: File[]; rejected: FileRejection[] } {
  const accepted: File[] = [];
  const rejected: FileRejection[] = [];
  for (const file of files) {
    if (!matchesAccept(file, accept)) rejected.push({ file, reason: 'type' });
    else if (maxSize !== undefined && file.size > maxSize) rejected.push({ file, reason: 'size' });
    else if (!multiple && accepted.length > 0) rejected.push({ file, reason: 'count' });
    else accepted.push(file);
  }
  return { accepted, rejected };
}

/** A file size in the largest unit that keeps it at 1 or more, e.g. "2.1 MB". */
export function formatFileSize(bytes: number, locale?: string): string {
  const units = ['byte', 'kilobyte', 'megabyte', 'gigabyte'] as const;
  let value = bytes;
  let unit = 0;
  while (value >= 1000 && unit < units.length - 1) {
    value /= 1000;
    unit += 1;
  }
  return new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: units[unit],
    unitDisplay: unit === 0 ? 'long' : 'short',
    maximumFractionDigits: unit === 0 ? 0 : 1,
  }).format(value);
}

/**
 * Anatomy: root[data-dragging][data-invalid][data-disabled] > zone(input, icon, label, help|error)
 * The zone is a <label> around a visually hidden native file input, so a click, Enter or Space
 * opens the picker and the input keeps the focus. There is no Base UI primitive for file input.
 */
function Dropzone({
  label,
  description,
  error,
  accept,
  maxSize,
  multiple = false,
  disabled,
  name,
  id,
  className,
  onFiles,
}: FileUploadDropzoneProps) {
  const autoId = useId();
  const inputId = id ?? `${autoId}-input`;
  const labelId = `${autoId}-label`;
  const helpId = `${autoId}-help`;
  const [dragging, setDragging] = useState(false);
  // dragenter and dragleave fire for every child; count them so the state ends when the pointer leaves the zone.
  const depth = useRef(0);

  const take = (files: File[]) => {
    if (disabled || files.length === 0) return;
    const { accepted, rejected } = sortFiles(files, { accept, maxSize, multiple });
    onFiles(accepted, rejected);
  };

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    take(Array.from(event.target.files ?? []));
    // Clear it so picking the same file again still fires change.
    event.target.value = '';
  };

  const hasFiles = (event: DragEvent) => Array.from(event.dataTransfer.types).includes('Files');

  const onDragEnter = (event: DragEvent) => {
    if (disabled || !hasFiles(event)) return;
    event.preventDefault();
    depth.current += 1;
    setDragging(true);
  };
  const onDragOver = (event: DragEvent) => {
    if (disabled || !hasFiles(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  };
  const onDragLeave = () => {
    depth.current = Math.max(0, depth.current - 1);
    if (depth.current === 0) setDragging(false);
  };
  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    depth.current = 0;
    setDragging(false);
    take(Array.from(event.dataTransfer.files));
  };

  return (
    <div
      className={join(styles.root, className)}
      data-dragging={dragging || undefined}
      data-invalid={error ? '' : undefined}
      data-disabled={disabled || undefined}
      onDragEnter={onDragEnter}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <label className={styles.zone} htmlFor={inputId}>
        <input
          className={styles.input}
          id={inputId}
          type="file"
          name={name}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-labelledby={labelId}
          aria-describedby={error || description ? helpId : undefined}
          aria-invalid={error ? true : undefined}
          onChange={onChange}
        />
        <span className={styles.icon}>
          <UploadIcon />
        </span>
        <span className={styles.label} id={labelId}>
          {label}
        </span>
        {error ? (
          <span className={styles.error} id={helpId}>
            {error}
          </span>
        ) : description ? (
          <span className={styles.help} id={helpId}>
            {description}
          </span>
        ) : null}
      </label>
    </div>
  );
}

export interface FileUploadListProps extends Omit<ComponentProps<'ul'>, 'className'> {
  className?: string;
}

function List({ className, ...rest }: FileUploadListProps) {
  return <ul className={join(styles.list, className)} {...rest} />;
}

export interface FileUploadItemProps extends Omit<ComponentProps<'li'>, 'className' | 'children'> {
  /** The file name. Long names end in an ellipsis; the full name is in the title. */
  name: string;
  /** Secondary detail after the name: the size, a page count. */
  meta?: ReactNode;
  /** What to do about the file, e.g. "Upload a PDF". Sets the item invalid. */
  error?: ReactNode;
  /** Trailing content: a Badge with the file's state, buttons to edit or remove it. */
  children?: ReactNode;
  className?: string;
}

/**
 * Anatomy: item[data-invalid] > icon + body(name + meta?, error?) + actions?
 */
function Item({ name, meta, error, children, className, ...rest }: FileUploadItemProps) {
  return (
    <li className={join(styles.item, className)} data-invalid={error ? '' : undefined} {...rest}>
      <Icon name="file" className={styles.fileIcon} />
      <span className={styles.body}>
        <span className={styles.heading}>
          <span className={styles.name} title={name}>
            {name}
          </span>
          {meta ? <span className={styles.meta}>{meta}</span> : null}
        </span>
        {error ? <span className={styles.itemError}>{error}</span> : null}
      </span>
      {children ? <span className={styles.actions}>{children}</span> : null}
    </li>
  );
}

/**
 * FileUpload: a dropzone that picks or receives files and sorts them by `accept`, `maxSize` and
 * `multiple`, and a list to show them. The parent owns the files; the dropzone only reports them.
 * Not in Figma. The zone and the rows are fields: the surface, outline and state colours of
 * TextField, with a dashed outline on the zone. Buttons in a row are Button and IconButton.
 */
export const FileUpload = { Dropzone, List, Item };
