import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconDisc } from './IconDisc';
import { CheckIcon, GoodIcon, InfoIcon, WarningIcon } from '../../icons';

const meta = {
  title: 'Core/IconDisc',
  component: IconDisc,
  args: { tone: 'green', size: 'lg', children: <CheckIcon /> },
  argTypes: {
    tone: {
      control: 'select',
      options: ['navy', 'blue', 'green', 'lime', 'yellow', 'purple', 'neutral'],
    },
    size: { control: 'select', options: ['md', 'lg'] },
  },
} satisfies Meta<typeof IconDisc>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
const row = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--gds-space-gap-md)',
  alignItems: 'center',
} as const;
export const Tones: Story = {
  render: () => (
    <div style={row}>
      <IconDisc tone="yellow">
        <WarningIcon />
      </IconDisc>
      <IconDisc tone="green">
        <CheckIcon />
      </IconDisc>
      <IconDisc tone="lime">
        <GoodIcon />
      </IconDisc>
      <IconDisc tone="blue">
        <InfoIcon />
      </IconDisc>
      <IconDisc tone="navy">
        <InfoIcon />
      </IconDisc>
      <IconDisc tone="purple">
        <InfoIcon />
      </IconDisc>
      <IconDisc tone="neutral">
        <InfoIcon />
      </IconDisc>
    </div>
  ),
};
export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      <IconDisc {...args} size="md" />
      <IconDisc {...args} size="lg" />
    </div>
  ),
};
