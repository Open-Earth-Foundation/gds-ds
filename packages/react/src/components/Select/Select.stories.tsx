import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { Link } from '../Link/Link';
import { Select } from './Select';

const options = (
  <>
    <Select.Option value="none">No changes</Select.Option>
    <Select.Option value="boundary">Yes, boundary changed</Select.Option>
    <Select.Option value="methodology">Yes, methodology changed</Select.Option>
    <Select.Option value="other">Other, please specify</Select.Option>
  </>
);

const meta = {
  title: 'Core/Select',
  component: Select,
  args: {
    label: 'Changes since the last inventory',
    placeholder: 'Select an option',
    on: 'default',
    children: options,
  },
  argTypes: {
    on: { control: 'select', options: ['default', 'inverse'] },
    link: { control: false },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 'var(--gds-size-dialog-md)', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

const stack: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--gds-space-gap-lg)',
};
// An open list is in a portal, so a story that opens one leaves room under the field for it.
const room: CSSProperties = { minHeight: 'var(--gds-size-dialog-md)' };
const inverse: CSSProperties = {
  ...stack,
  padding: 'var(--gds-space-inset-lg)',
  borderRadius: 'var(--gds-radius-container)',
  background: 'var(--gds-color-surface-inverse-base)',
};

/** Label and field with a placeholder. Hover it, focus it and open it to see the interaction states. */
export const Default: Story = {};

/** Figma "Filled": the chosen label in the field colour. */
export const Filled: Story = { args: { defaultValue: 'boundary' } };

/** Figma "Open": the field at the focus width, the list under it, the chosen option tinted with a check. */
export const Open: Story = {
  args: { defaultValue: 'none', defaultOpen: true },
  decorators: [
    (Story) => (
      <div style={room}>
        <Story />
      </div>
    ),
  ],
};

/** Figma "Show helper". */
export const WithHelper: Story = {
  args: { description: 'Compared with the inventory you reported last' },
};

/** Figma "Show link": a link at the end of the label row. */
export const WithLink: Story = {
  args: {
    link: (
      <Link href="#help" variant="subtle">
        What counts as a change?
      </Link>
    ),
  },
};

/** Figma "Show label" off: the label leaves the screen and stays the name of the field. */
export const HiddenLabel: Story = { args: { hideLabel: true } };

export const Disabled: Story = {
  args: { disabled: true, description: 'Set by your national coordinator' },
};

export const DisabledFilled: Story = { args: { disabled: true, defaultValue: 'none' } };

/** The Figma "Menu item" with its second line and its meta, and one option that cannot be chosen. */
export const OptionsWithDetail: Story = {
  args: {
    label: 'Emission factor',
    defaultValue: 'diesel',
    defaultOpen: true,
    children: (
      <>
        <Select.Option value="diesel" description="Road transport" meta="74,1 per TJ">
          Diesel
        </Select.Option>
        <Select.Option value="petrol" description="Road transport" meta="69,3 per TJ">
          Petrol
        </Select.Option>
        <Select.Option
          value="lpg"
          description="Not used in this inventory"
          meta="63,1 per TJ"
          disabled
        >
          Liquefied petroleum gas
        </Select.Option>
      </>
    ),
  },
  decorators: Open.decorators,
};

/** The Figma "Menu section label": options in named groups. */
export const Groups: Story = {
  args: {
    label: 'Emission factor',
    defaultOpen: true,
    children: (
      <>
        <Select.Group label="Used in this inventory">
          <Select.Option value="diesel">Diesel</Select.Option>
          <Select.Option value="petrol">Petrol</Select.Option>
        </Select.Group>
        <Select.Group label="Other">
          <Select.Option value="lpg">Liquefied petroleum gas</Select.Option>
          <Select.Option value="cng">Compressed natural gas</Select.Option>
        </Select.Group>
      </>
    ),
  },
  decorators: Open.decorators,
};

/** Not in Figma. Required is said in words. */
export const Required: Story = { args: { required: true } };

/** Not in Figma. The error takes the place of the helper and says what to do. */
export const Invalid: Story = {
  args: {
    description: 'Compared with the inventory you reported last',
    error: 'Choose one option to continue',
  },
};

/** Every state on a dark panel. The list is on the same layer as its field. */
export const OnInverse: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <div style={inverse}>
      <Select {...args} description="Compared with the inventory you reported last" />
      <Select {...args} defaultValue="boundary" />
      <Select
        {...args}
        link={
          <Link href="#help" variant="subtle" on="inverse">
            What counts as a change?
          </Link>
        }
      />
      <Select {...args} error="Choose one option to continue" required />
      <Select {...args} disabled description="Set by your national coordinator" />
    </div>
  ),
};

/** Figma "On = Inverse, State = Open". */
export const OnInverseOpen: Story = {
  args: { on: 'inverse', defaultValue: 'none', defaultOpen: true },
  render: (args) => (
    <div style={{ ...inverse, ...room }}>
      <Select {...args} />
    </div>
  ),
};
