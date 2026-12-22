import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { Tag } from '../Tag/Tag';
import { InlineSelect } from './InlineSelect';

const options = (
  <>
    <InlineSelect.Option value="secured">Secured</InlineSelect.Option>
    <InlineSelect.Option value="partial">Partially secured</InlineSelect.Option>
    <InlineSelect.Option value="none">Not secured</InlineSelect.Option>
    <InlineSelect.Option value="unknown">Not known</InlineSelect.Option>
  </>
);

const meta = {
  title: 'Core/Inline select',
  component: InlineSelect,
  args: {
    label: 'Finance',
    placeholder: 'Select an option',
    defaultValue: 'secured',
    width: 'fill',
    on: 'default',
    children: options,
  },
  argTypes: {
    width: { control: 'inline-radio', options: ['fill', 'hug'] },
    on: { control: 'select', options: ['default', 'inverse'] },
    tag: { control: false },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 'var(--gds-size-modal-sm)', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InlineSelect>;
export default meta;
type Story = StoryObj<typeof meta>;

const stack: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 'var(--gds-space-gap-lg)',
};
// An open list is in a portal, so a story that opens one leaves room under the value for it.
const room: CSSProperties = { minHeight: 'var(--gds-size-dialog-md)' };
const inverse: CSSProperties = {
  ...stack,
  padding: 'var(--gds-space-inset-lg)',
  borderRadius: 'var(--gds-radius-container)',
  background: 'var(--gds-color-surface-inverse-base)',
};

/** The chosen value on its underline. Hover it: the underline gets stronger and the chevron shows. */
export const Default: Story = {};

/** Figma "Empty": the placeholder, the chevron and the strong underline say there is something to choose. */
export const Empty: Story = { args: { defaultValue: null } };

/** Figma "Open": the value becomes a focused field, the list under it, the chosen option tinted with a check. */
export const Open: Story = {
  args: { defaultOpen: true },
  decorators: [
    (Story) => (
      <div style={room}>
        <Story />
      </div>
    ),
  ],
};

/** Figma "Read-only": plain text. No underline, no chevron, no list. */
export const ReadOnly: Story = { args: { readOnly: true } };

/** Figma "Show tag": a tag next to the label says where the value comes from. */
export const WithTag: Story = { args: { tag: <Tag variant="dashed">Prefilled</Tag> } };

/** Figma "Show helper". */
export const WithHelper: Story = {
  args: { description: 'Funding that is committed in an approved budget' },
};

/** Figma "Show label" off: the label leaves the screen and stays the name of the value. */
export const HiddenLabel: Story = { args: { hideLabel: true } };

/** Figma "Width = Hug": as wide as its value, for a row or a sentence. */
export const Hug: Story = {
  render: (args) => (
    <div style={stack}>
      <InlineSelect {...args} width="hug" />
      <InlineSelect {...args} width="hug" defaultValue={null} />
      <InlineSelect {...args} width="hug" readOnly />
    </div>
  ),
};

/** Figma "Width = Hug, State = Open". */
export const HugOpen: Story = {
  args: { width: 'hug', defaultOpen: true },
  decorators: Open.decorators,
};

/** Not in Figma. */
export const Disabled: Story = { args: { disabled: true } };

/** Not in Figma. Every state on a dark panel; the list is on the same layer. */
export const OnInverse: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <div style={{ ...inverse, alignItems: 'stretch' }}>
      <InlineSelect
        {...args}
        tag={
          <Tag variant="dashed" on="inverse">
            Prefilled
          </Tag>
        }
        description="Funding that is committed in an approved budget"
      />
      <InlineSelect {...args} defaultValue={null} />
      <InlineSelect {...args} readOnly />
      <InlineSelect {...args} disabled />
    </div>
  ),
};

/** Not in Figma. Open on a dark panel. */
export const OnInverseOpen: Story = {
  args: { on: 'inverse', defaultOpen: true },
  render: (args) => (
    <div style={{ ...inverse, ...room, alignItems: 'stretch' }}>
      <InlineSelect {...args} />
    </div>
  ),
};
