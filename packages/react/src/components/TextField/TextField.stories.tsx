import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { Link } from '../Link/Link';
import { TextField } from './TextField';

const meta = {
  title: 'Core/TextField',
  component: TextField,
  args: {
    label: 'Population',
    placeholder: '2 900 000',
    on: 'default',
  },
  argTypes: {
    on: { control: 'select', options: ['default', 'inverse'] },
    link: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 'var(--gds-size-dialog-md)', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

const stack: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--gds-space-gap-lg)',
};
const inverse: CSSProperties = {
  ...stack,
  padding: 'var(--gds-space-inset-lg)',
  borderRadius: 'var(--gds-radius-container)',
  background: 'var(--gds-color-surface-inverse-base)',
};

/** Label and field. Hover it and click into it to see the two interaction states. */
export const Default: Story = {};

/** Figma "Filled": the value in the field colour, the border back at rest. */
export const Filled: Story = { args: { defaultValue: '2 886 698' } };

/** Figma "Focus": the border at the focus width, in the focus colour. */
export const Focused: Story = { args: { defaultValue: '2 886 698', autoFocus: true } };

/** Figma "Show helper". */
export const WithHelper: Story = {
  args: { description: 'Latest census or official estimate' },
};

/** Figma "Show link": a link at the end of the label row. */
export const WithLink: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: undefined,
    link: (
      <Link href="#reset" variant="subtle">
        Forgot password?
      </Link>
    ),
  },
};

/** Figma "Show label" off: the label leaves the screen and stays the name of the field. */
export const HiddenLabel: Story = {
  args: { label: 'Search cities', hideLabel: true, placeholder: 'Search cities', type: 'search' },
};

export const Disabled: Story = {
  args: { disabled: true, description: 'Set by your national coordinator' },
};

export const DisabledFilled: Story = {
  args: { disabled: true, defaultValue: 'Salvador', label: 'City' },
};

/** Not in Figma. Required is said in words. */
export const Required: Story = { args: { required: true } };

/** Not in Figma. A unit or a currency after the value. */
export const WithSuffix: Story = {
  args: { label: 'Scope 2 emissions', suffix: 'tCO₂e', placeholder: '0' },
};

/** Not in Figma. The error takes the place of the helper and says what to do. */
export const Invalid: Story = {
  args: {
    description: 'Latest census or official estimate',
    error: 'Enter a whole number without separators',
    defaultValue: '2.9M',
  },
};

/** Every state on a dark panel. */
export const OnInverse: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <div style={inverse}>
      <TextField {...args} description="Latest census or official estimate" />
      <TextField {...args} defaultValue="2 886 698" />
      <TextField
        {...args}
        label="Password"
        type="password"
        placeholder={undefined}
        link={
          <Link href="#reset" variant="subtle" on="inverse">
            Forgot password?
          </Link>
        }
      />
      <TextField {...args} label="Scope 2 emissions" suffix="tCO₂e" placeholder="0" required />
      <TextField {...args} error="Enter a whole number without separators" defaultValue="2.9M" />
      <TextField {...args} disabled description="Set by your national coordinator" />
    </div>
  ),
};
