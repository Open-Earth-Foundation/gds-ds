import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { StatusIcon } from './StatusIcon';

const meta = {
  title: 'Core/Status icon',
  component: StatusIcon,
  args: { status: 'complete' },
  argTypes: { status: { control: 'select', options: ['complete', 'in-progress', 'not-started'] } },
} satisfies Meta<typeof StatusIcon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Complete: Story = {};
export const InProgress: Story = { args: { status: 'in-progress' } };
export const NotStarted: Story = { args: { status: 'not-started' } };

const row = {
  display: 'flex',
  gap: 'var(--gds-space-gap-sm)',
  alignItems: 'center',
  font: 'var(--gds-type-body-s)',
} as const;

/** The status is written next to the icon, so the icon carries no name of its own. */
export const WithText: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-sm)' }}>
      <span style={row}>
        <StatusIcon status="complete" label="" /> Complete
      </span>
      <span style={row}>
        <StatusIcon status="in-progress" label="" /> In progress
      </span>
      <span style={row}>
        <StatusIcon status="not-started" label="" /> Not started
      </span>
    </div>
  ),
};

/** Complete and in progress take the colour of the tool they sit in. */
export const InEachTool: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-sm)' }}>
      {tools.map((tool) => (
        <span key={tool} data-gds-tool={tool} style={row}>
          <StatusIcon status="complete" />
          <StatusIcon status="in-progress" />
          <StatusIcon status="not-started" />
          {toolNames[tool]}
        </span>
      ))}
    </div>
  ),
};
