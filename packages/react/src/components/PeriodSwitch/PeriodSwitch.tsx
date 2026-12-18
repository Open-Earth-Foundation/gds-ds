import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { useState } from 'react';
import { join } from '../../utils';
import styles from './PeriodSwitch.module.css';

export interface PeriodSwitchProps<V extends string = string> extends Omit<
  ToggleGroup.Props<V>,
  'className' | 'value' | 'defaultValue' | 'onValueChange' | 'multiple'
> {
  className?: string;
  /** The selected period. With it the parent owns the selection; pair it with `onValueChange`. */
  value?: V;
  /** The period selected at first, when the component keeps the selection itself. */
  defaultValue?: V;
  /** Called with the new period. Pressing the selected period again does not call it. */
  onValueChange?: (value: V) => void;
}

export interface PeriodSwitchOptionProps<V extends string = string> extends Omit<
  Toggle.Props<V>,
  'className' | 'value'
> {
  className?: string;
  /** What `value` and `onValueChange` carry for this option. */
  value: V;
}

/**
 * Anatomy: root[role=group][data-disabled] > option[aria-pressed][data-pressed][data-disabled]*
 * State from Base UI ToggleGroup and Toggle: data-pressed on the selected option, data-disabled.
 * Chooses one period out of a few. One is always selected: pressing the selected one again keeps it.
 */
function PeriodSwitchRoot<V extends string = string>({
  className,
  value,
  defaultValue,
  onValueChange,
  ...rest
}: PeriodSwitchProps<V>) {
  const [own, setOwn] = useState(defaultValue);
  const selected = value ?? own;
  return (
    <ToggleGroup<V>
      {...rest}
      className={join(styles.root, className)}
      value={selected === undefined ? [] : [selected]}
      onValueChange={(next) => {
        const picked = next[0];
        if (picked === undefined) return;
        setOwn(picked);
        onValueChange?.(picked);
      }}
    />
  );
}

function Option<V extends string = string>({ className, ...rest }: PeriodSwitchOptionProps<V>) {
  return <Toggle<V> {...rest} className={join(styles.option, className)} />;
}

export const PeriodSwitch = Object.assign(PeriodSwitchRoot, { Option });
