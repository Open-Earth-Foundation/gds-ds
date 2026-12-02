import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { CheckIcon, CloseIcon } from '../../icons';

const meta = {
  title: 'Core/Button',
  component: Button,
  args: { children: 'Save draft', variant: 'primary', size: 'md' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'strong', 'secondary', 'ghost', 'destructive'],
    },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
/** The brand's blue call to action: a filled action that is not the view's main one. */
export const Strong: Story = { args: { variant: 'strong', children: 'Open Monitor' } };
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Ghost: Story = { args: { variant: 'ghost' } };
export const Destructive: Story = {
  args: { variant: 'destructive', children: 'Delete inventory' },
};
export const Disabled: Story = { args: { disabled: true } };
export const WithIcon: Story = { args: { iconStart: <CheckIcon />, children: 'Submitted' } };
export const IconOnly: Story = {
  args: { iconOnly: true, 'aria-label': 'Close', children: <CloseIcon /> },
};
/** A label is always one line. Where the space is too narrow it ends in an ellipsis; it never wraps. */
export const LongLabel: Story = {
  args: { children: 'Download the consolidated inventory' },
  render: (args) => (
    <div style={{ width: 'calc(var(--gds-size-reading-width) / 4)' }}>
      <Button {...args} />
    </div>
  ),
};
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 'var(--gds-space-gap-sm)', alignItems: 'center' }}>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  ),
};
