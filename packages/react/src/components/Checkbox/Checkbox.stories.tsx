import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'Core/Checkbox',
  component: Checkbox,
  args: { children: 'Include Scope 3 estimates', on: 'default' },
  argTypes: { on: { control: 'inline-radio', options: ['default', 'inverse'] } },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

const column = {
  display: 'grid',
  justifyItems: 'start',
  gap: 'var(--gds-space-gap-sm)',
} as const;
const inverse = {
  ...column,
  padding: 'var(--gds-space-inset-lg)',
  background: 'var(--gds-color-surface-inverse-base)',
} as const;

/** Figma State=Off. */
export const Default: Story = {};

/** Figma State=On. */
export const Checked: Story = { args: { defaultChecked: true } };

/** Not in Figma. Some, not all, of the items under it are chosen. */
export const Indeterminate: Story = {
  args: { indeterminate: true, children: 'Some sub-sectors selected' },
};

/** Not in Figma. */
export const Disabled: Story = {
  render: (args) => (
    <div style={column}>
      <Checkbox {...args} disabled />
      <Checkbox {...args} disabled defaultChecked />
      <Checkbox {...args} disabled indeterminate />
    </div>
  ),
};

/** Every state on the default layer. Hover and focus show on pointer and keyboard. */
export const States: Story = {
  render: (args) => (
    <div style={column}>
      <Checkbox {...args}>Off</Checkbox>
      <Checkbox {...args} defaultChecked>
        On
      </Checkbox>
      <Checkbox {...args} indeterminate>
        Indeterminate
      </Checkbox>
      <Checkbox {...args} disabled>
        Off, disabled
      </Checkbox>
      <Checkbox {...args} disabled defaultChecked>
        On, disabled
      </Checkbox>
    </div>
  ),
};

/** Figma Layer=Inverse: on a dark panel. */
export const OnInverse: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <div style={inverse}>
      <Checkbox {...args}>Off</Checkbox>
      <Checkbox {...args} defaultChecked>
        On
      </Checkbox>
      <Checkbox {...args} indeterminate>
        Indeterminate
      </Checkbox>
      <Checkbox {...args} disabled>
        Off, disabled
      </Checkbox>
      <Checkbox {...args} disabled defaultChecked>
        On, disabled
      </Checkbox>
    </div>
  ),
};

/** The box alone, as Figma draws it. It needs `aria-label`. */
export const BoxOnly: Story = {
  args: { children: undefined },
  render: (args) => (
    <div style={{ display: 'flex', gap: 'var(--gds-space-gap-lg)' }}>
      <Checkbox {...args} aria-label="Select row 1" defaultChecked />
      <Checkbox {...args} aria-label="Select row 2" />
    </div>
  ),
};
