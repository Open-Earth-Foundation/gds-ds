import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from './Switch';

const meta = {
  title: 'Core/Switch',
  component: Switch,
  args: { children: 'Show estimated values', on: 'default' },
  argTypes: { on: { control: 'inline-radio', options: ['default', 'inverse'] } },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

const column = {
  display: 'grid',
  justifyItems: 'start',
  gap: 'var(--gds-space-gap-sm)',
} as const;

export const Default: Story = {};
export const On: Story = { args: { defaultChecked: true } };

export const Disabled: Story = {
  render: (args) => (
    <div style={column}>
      <Switch {...args} disabled />
      <Switch {...args} disabled defaultChecked />
    </div>
  ),
};

/** Every state on the default layer. Hover and focus show on pointer and keyboard. */
export const States: Story = {
  render: (args) => (
    <div style={column}>
      <Switch {...args}>Off</Switch>
      <Switch {...args} defaultChecked>
        On
      </Switch>
      <Switch {...args} disabled>
        Off, disabled
      </Switch>
      <Switch {...args} disabled defaultChecked>
        On, disabled
      </Switch>
    </div>
  ),
};

/** On a dark panel. */
export const OnInverse: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <div
      style={{
        ...column,
        padding: 'var(--gds-space-inset-lg)',
        background: 'var(--gds-color-surface-inverse-base)',
      }}
    >
      <Switch {...args}>Off</Switch>
      <Switch {...args} defaultChecked>
        On
      </Switch>
      <Switch {...args} disabled>
        Off, disabled
      </Switch>
      <Switch {...args} disabled defaultChecked>
        On, disabled
      </Switch>
    </div>
  ),
};
