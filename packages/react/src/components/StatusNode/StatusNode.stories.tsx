import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusNode } from './StatusNode';

const meta = {
  title: 'Data/StatusNode',
  component: StatusNode,
  args: { tone: 'green', state: 'highlight', size: 'md', children: '2026', caption: 'Approved' },
  argTypes: {
    tone: {
      control: 'select',
      options: ['navy', 'blue', 'green', 'lime', 'yellow', 'purple', 'neutral'],
    },
    state: { control: 'select', options: ['complete', 'highlight', 'stagnant', 'pending'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof StatusNode>;
export default meta;
type Story = StoryObj<typeof meta>;

// Room around the nodes: a glow reaches about half a node past its edge, and a story must not cut it.
const row = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--gds-space-section)',
  alignItems: 'center',
  padding: 'calc(var(--gds-space-section) * 1.5)',
} as const;

export const Default: Story = {
  render: (args) => <div style={row}>{<StatusNode {...args} />}</div>,
};
/** The four ways a node is drawn, and what each one says. */
export const States: Story = {
  render: () => (
    <div style={row}>
      <StatusNode tone="blue" state="complete" caption="Complete">
        2024
      </StatusNode>
      <StatusNode tone="blue" state="highlight" caption="Highlight">
        2025
      </StatusNode>
      <StatusNode tone="blue" state="stagnant" caption="Stagnant">
        2026
      </StatusNode>
      <StatusNode tone="blue" state="pending" caption="Pending">
        2027
      </StatusNode>
    </div>
  ),
};
/** The brand's own example: four reporting years, each where it stands. */
export const ReportingYears: Story = {
  render: () => (
    <div style={row}>
      <StatusNode tone="blue" state="complete" caption="Carried in">
        2024
      </StatusNode>
      <StatusNode tone="neutral" state="stagnant" caption="No report">
        2025
      </StatusNode>
      <StatusNode tone="green" state="highlight" size="lg" caption="Approved">
        2026
      </StatusNode>
      <StatusNode tone="lime" state="complete" caption="Draft">
        2027
      </StatusNode>
    </div>
  ),
};
export const Tones: Story = {
  render: () => (
    <div style={row}>
      {(['navy', 'blue', 'green', 'lime', 'yellow', 'purple', 'neutral'] as const).map((tone) => (
        <StatusNode key={tone} tone={tone} state="highlight" caption={tone}>
          12
        </StatusNode>
      ))}
    </div>
  ),
};
export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <StatusNode tone="green" size="sm" caption="Approved">
        2026
      </StatusNode>
      <StatusNode tone="green" size="md" caption="Approved">
        2026
      </StatusNode>
      <StatusNode tone="green" size="lg" caption="Approved">
        2026
      </StatusNode>
    </div>
  ),
};
/** A caption of more than about ten characters goes under the node. */
export const CaptionBelow: Story = {
  render: () => (
    <div style={row}>
      <StatusNode
        tone="green"
        state="highlight"
        caption="Ready for report"
        captionPlacement="below"
      >
        2026
      </StatusNode>
      <StatusNode tone="blue" state="pending" caption="Waiting for data" captionPlacement="below">
        2027
      </StatusNode>
    </div>
  ),
};
