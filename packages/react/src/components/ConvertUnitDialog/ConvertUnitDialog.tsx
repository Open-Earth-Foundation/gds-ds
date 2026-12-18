import { useState } from 'react';
import type { ReactElement, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { Popover } from '../Popover/Popover';
import type { PopoverPopupProps } from '../Popover/Popover';
import { Select } from '../Select/Select';
import { TextField } from '../TextField/TextField';
import styles from './ConvertUnitDialog.module.css';

export interface ConvertUnit {
  /** What `convert` and `onFromUnitChange` receive. */
  value: string;
  /** The unit as written: "m³". */
  label: string;
}

/** What `convert` gives back: the figure in the target unit, or nothing when there is none yet. */
export type ConvertResult = number | string | null | undefined;

export interface ConvertUnitDialogProps {
  /** The control that opens the popover: `<ConvertTrigger aria-label="Convert the unit" />`. */
  trigger: ReactElement;
  /** The amount as typed. With it the parent owns the amount; pair it with `onValueChange`. */
  value?: string;
  /** The amount at first. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** The unit the amount is in. With it the parent owns the unit; pair it with `onFromUnitChange`. */
  fromUnit?: string;
  /** The unit at first. Without it, the first of `units`. */
  defaultFromUnit?: string;
  onFromUnitChange?: (unit: string) => void;
  /** The units the amount can be in. */
  units: ConvertUnit[];
  /** The unit the row holds, which the amount is converted to. */
  toUnit: string;
  /** The target unit as written: "TJ". Without it, `toUnit`. */
  toUnitLabel?: string;
  /**
   * Does the conversion: the component does none. It gets the amount as typed, the unit it is in and
   * the target unit. Give back the figure, as a number or as text already formatted, or nothing.
   */
  convert?: (value: string, fromUnit: string, toUnit: string) => ConvertResult;
  /** The converted figure, when the parent has it already. It takes the place of `convert`. */
  result?: ConvertResult;
  /** Called with the figure and the target unit when the user presses "Use…". The popover closes. */
  onUse?: (result: number | string, unit: string) => void;
  /** The title. Without it, "Convert to" and the target unit. */
  title?: ReactNode;
  /** Name of the amount field. Not shown. */
  valueLabel?: string;
  /** Name of the unit field. Not shown. */
  unitLabel?: string;
  /** What stands in for the figure while there is none. */
  emptyResult?: string;
  /** The line under the fields: the factor used and its source. */
  note?: ReactNode;
  /** The label of the main action. It gets the figure with its unit: "3,146.2 TJ". */
  useLabel?: (result: string) => ReactNode;
  cancelLabel?: ReactNode;
  /** The quiet line under the actions. */
  footnote?: ReactNode;
  /** The layer the popover is. Figma draws it inverse. */
  on?: On;
  /** Whether the popover is open. With it the parent owns the state; pair it with `onOpenChange`. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: PopoverPopupProps['side'];
  align?: PopoverPopupProps['align'];
  className?: string;
}

const hasFigure = (result: ConvertResult): result is number | string =>
  typeof result === 'number' ? Number.isFinite(result) : Boolean(result);

/**
 * The Figma "Dialog · Convert unit": the Popover (md) with the convert-unit content.
 * Anatomy: Popover.Root > the trigger + Popover.Popup.root(header(title), body(conversion(value, unit,
 * arrow, result), note?), actions(use, cancel), footnote).
 * Props as data attributes: data-on (and data-size="md") on the popup.
 * The amount and its unit live here until "Use…"; nothing is saved by this component.
 */
export function ConvertUnitDialog({
  trigger,
  value: valueProp,
  defaultValue = '',
  onValueChange,
  fromUnit: fromUnitProp,
  defaultFromUnit,
  onFromUnitChange,
  units,
  toUnit,
  toUnitLabel = toUnit,
  convert,
  result: resultProp,
  onUse,
  title,
  valueLabel = 'Value',
  unitLabel = 'Unit',
  emptyResult = '–',
  note,
  useLabel = (result) => `Use ${result}`,
  cancelLabel = 'Cancel',
  footnote = 'Nothing is saved until you press Save in the row.',
  on = 'inverse',
  open,
  defaultOpen,
  onOpenChange,
  side,
  align,
  className,
}: ConvertUnitDialogProps) {
  const [ownValue, setOwnValue] = useState(defaultValue);
  const [ownFromUnit, setOwnFromUnit] = useState(defaultFromUnit ?? units[0]?.value ?? '');
  const value = valueProp ?? ownValue;
  const fromUnit = fromUnitProp ?? ownFromUnit;

  const result = resultProp !== undefined ? resultProp : convert?.(value, fromUnit, toUnit);
  const figure = hasFigure(result) ? `${result} ${toUnitLabel}` : undefined;

  return (
    <Popover.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Popover.Trigger render={trigger} />
      <Popover.Popup
        className={join(styles.root, className)}
        size="md"
        on={on}
        side={side}
        align={align}
        title={title ?? `Convert to ${toUnitLabel}`}
        footnote={footnote}
        actions={
          <>
            <Popover.Close
              render={<Button variant="action" size="sm" disabled={!figure} />}
              onClick={() => {
                if (hasFigure(result)) onUse?.(result, toUnit);
              }}
            >
              {useLabel(figure ?? toUnitLabel)}
            </Popover.Close>
            <Popover.Close render={<Button variant="secondary" size="sm" on={on} />}>
              {cancelLabel}
            </Popover.Close>
          </>
        }
      >
        <div className={styles.conversion}>
          <TextField
            className={styles.value}
            label={valueLabel}
            hideLabel
            inputMode="decimal"
            autoComplete="off"
            on={on}
            value={value}
            onChange={(event) => {
              setOwnValue(event.target.value);
              onValueChange?.(event.target.value);
            }}
          />
          <Select<string>
            className={styles.unit}
            label={unitLabel}
            hideLabel
            on={on}
            value={fromUnit}
            onValueChange={(unit) => {
              if (unit == null) return;
              setOwnFromUnit(unit);
              onFromUnitChange?.(unit);
            }}
          >
            {units.map((unit) => (
              <Select.Option key={unit.value} value={unit.value}>
                {unit.label}
              </Select.Option>
            ))}
          </Select>
          <span className={styles.arrow}>
            <Icon name="arrow-right" />
          </span>
          <output className={styles.result} data-empty={figure ? undefined : ''}>
            {figure ?? emptyResult}
          </output>
        </div>
        {note != null && <p className={styles.note}>{note}</p>}
      </Popover.Popup>
    </Popover.Root>
  );
}
