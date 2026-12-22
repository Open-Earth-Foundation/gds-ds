import type { Meta, StoryObj } from '@storybook/react-vite';
import { NumberedStep } from './NumberedStep';
import { Link } from '../Link/Link';

const panel = {
  padding: 'var(--gds-space-inset-xl)',
  background: 'var(--gds-color-surface-inverse-base)',
} as const;

const meta = {
  title: 'Core/Numbered step',
  component: NumberedStep,
  args: {
    number: '01',
    title: 'Check what was imported',
    description:
      'Values from the Inventory app arrive with source and date. Only edit what you know better.',
    highlighted: false,
    divider: true,
    on: 'default',
  },
  argTypes: { on: { control: 'select', options: ['default', 'inverse'] } },
  // The dark panel follows the `on` arg, so a step on the inverse layer is always shown on its ground.
  decorators: [
    (Story, { args }) => (
      <div style={args.on === 'inverse' ? panel : undefined}>
        <div style={{ width: 'calc(var(--gds-size-modal-sm) + var(--gds-size-control-compact))' }}>
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof NumberedStep>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Highlighted: Story = { args: { highlighted: true } };
export const WithNote: Story = { args: { note: 'YOU EDITED WATERBORNE NAVIGATION ON 17 MAY' } };
export const HighlightedWithNote: Story = {
  args: { highlighted: true, note: 'YOU EDITED WATERBORNE NAVIGATION ON 17 MAY' },
};
export const TitleOnly: Story = { args: { description: undefined } };
export const WithoutDivider: Story = { args: { divider: false } };

export const OnInverse: Story = { args: { on: 'inverse' } };
export const OnInverseHighlighted: Story = { args: { on: 'inverse', highlighted: true } };
export const OnInverseWithNote: Story = {
  args: { on: 'inverse', note: 'YOU EDITED WATERBORNE NAVIGATION ON 17 MAY' },
};
export const OnInverseHighlightedWithNote: Story = {
  args: { on: 'inverse', highlighted: true, note: 'YOU EDITED WATERBORNE NAVIGATION ON 17 MAY' },
};

/** Steps in order are a list. One step, the one that needs the reader now, is highlighted. */
export const List: Story = {
  render: (args) => (
    <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
      <li>
        <NumberedStep {...args} />
      </li>
      <li>
        <NumberedStep
          {...args}
          number="02"
          title="Fill in what is missing"
          description="Three sectors have no activity data yet."
          note="3 SECTORS LEFT"
          highlighted
        />
      </li>
      <li>
        <NumberedStep {...args} number="03" title="Send it for review">
          The reviewer gets a message. <Link href="#review">How review works</Link>
        </NumberedStep>
      </li>
    </ol>
  ),
};
