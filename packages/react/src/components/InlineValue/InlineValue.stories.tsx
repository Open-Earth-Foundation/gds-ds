import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ConvertTrigger } from '../ConvertTrigger/ConvertTrigger';
import { InlineValue, type InlineValueProps } from './InlineValue';

const meta = {
  title: 'Data/Inline value',
  component: InlineValue,
  args: { 'aria-label': 'Amount, heating oil', value: '407,6', unit: 'TJ' },
} satisfies Meta<typeof InlineValue>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The width of the Amount column in the Figma table row: the open field fills it. */
const cell = { width: 'calc(var(--gds-size-control-compact) * 3.75)' };

function Editable(args: InlineValueProps) {
  const [value, setValue] = useState(args.value);
  return (
    <div style={cell}>
      <InlineValue {...args} value={value} onSave={setValue} />
    </div>
  );
}

/** Figma State=Default. Move the pointer over it for State=Hover; press it to edit. Enter saves, Escape cancels. */
export const Default: Story = {
  render: (args) => <Editable {...args} />,
};

/** Figma State=Empty: no value yet. */
export const Empty: Story = {
  args: { value: undefined, placeholder: 'Add value' },
  render: Default.render,
};

/** Figma State=Focus: the open field. */
export const Editing: Story = {
  args: { defaultEditing: true },
  render: (args) => (
    <div style={cell}>
      <InlineValue {...args} />
    </div>
  ),
};

/** Figma State=Read-only: a figure that is not edited here. */
export const ReadOnly: Story = { args: { readOnly: true } };

/** Figma State=Disabled: editable, and locked right now. */
export const Disabled: Story = { args: { disabled: true } };

/** Figma Show convert. The trigger shows under the pointer, with keyboard focus and in the open field. */
export const WithConvert: Story = {
  args: { convert: <ConvertTrigger aria-label="Convert the unit" /> },
  render: Default.render,
};

/** Figma State=Focus with Show convert. */
export const EditingWithConvert: Story = {
  args: { defaultEditing: true, convert: <ConvertTrigger aria-label="Convert the unit" /> },
  render: Editing.render,
};

/** Every state at rest, side by side as in the Figma component set. */
export const AllStates: Story = {
  render: (args) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--gds-space-gap-xl)',
      }}
    >
      <InlineValue {...args} />
      <InlineValue {...args} value={undefined} />
      <div style={cell}>
        <InlineValue {...args} defaultEditing />
      </div>
      <InlineValue {...args} readOnly />
      <InlineValue {...args} disabled />
    </div>
  ),
};
