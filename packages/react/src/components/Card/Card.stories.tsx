import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';
import { Button } from '../Button/Button';
import { Tag } from '../Tag/Tag';

const meta = {
  title: 'Core/Card',
  component: Card,
  args: {
    eyebrow: 'Stationary energy',
    title: 'Residential buildings',
    children: 'Electricity and fuel use in homes. Nine of twelve sub-sectors have data for 2024.',
  },
  argTypes: { on: { control: 'select', options: ['default', 'inverse'] } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 'var(--gds-size-modal-sm)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Lifted off the page. Use it only where the card floats over other content. */
export const Elevated: Story = { args: { elevated: true } };

/** Body only: no eyebrow, title or actions, so no header. */
export const BodyOnly: Story = { args: { eyebrow: undefined, title: undefined } };

export const WithActionsAndFooter: Story = {
  args: {
    actions: <Tag variant="attention">3 missing</Tag>,
    footer: (
      <>
        <Button variant="secondary" size="sm">
          Skip
        </Button>
        <Button size="sm">Add data</Button>
      </>
    ),
  },
};

/** A card on a dark panel. */
export const OnInverse: Story = {
  args: {
    on: 'inverse',
    actions: (
      <Tag variant="attention" on="inverse">
        3 missing
      </Tag>
    ),
    footer: (
      <>
        <Button variant="secondary" size="sm" on="inverse">
          Skip
        </Button>
        <Button size="sm" on="inverse">
          Add data
        </Button>
      </>
    ),
  },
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
