import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio, RadioGroup } from './RadioGroup';

const meta = {
  title: 'Core/RadioGroup',
  component: RadioGroup,
  args: { label: 'Reporting basis', defaultValue: 'basic', on: 'default' },
  argTypes: { on: { control: 'inline-radio', options: ['default', 'inverse'] } },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="basic">GPC BASIC</Radio>
      <Radio value="basic-plus">GPC BASIC+</Radio>
      <Radio value="custom" disabled>
        Custom (not available for this membership)
      </Radio>
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

/** One option chosen, one not, one disabled. Hover and focus show on pointer and keyboard. */
export const Default: Story = {};

/** Nothing chosen yet. */
export const NoneChosen: Story = { args: { defaultValue: undefined } };

/** The whole group disabled. The chosen option keeps its dot. */
export const Disabled: Story = { args: { disabled: true } };

/** On a dark panel. */
export const OnInverse: Story = {
  args: { on: 'inverse' },
  decorators: [
    (Story) => (
      <div
        style={{
          padding: 'var(--gds-space-inset-lg)',
          background: 'var(--gds-color-surface-inverse-base)',
        }}
      >
        <Story />
      </div>
    ),
  ],
};
