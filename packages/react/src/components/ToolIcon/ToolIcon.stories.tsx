import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { ToolIcon } from './ToolIcon';

const meta = {
  title: 'Brand/Tool icon',
  component: ToolIcon,
  args: { tool: 'report', tone: 'dark', size: 'md' },
  argTypes: {
    tool: { control: 'select', options: tools },
    tone: { control: 'select', options: ['dark', 'light', 'accent'] },
    size: { control: 'select', options: ['sm', 'md'] },
  },
} satisfies Meta<typeof ToolIcon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const row = { display: 'flex', gap: 'var(--gds-space-gap-lg)', alignItems: 'center' } as const;
const cell = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 'var(--gds-space-gap-sm)',
  font: 'var(--gds-type-label)',
} as const;

/** The seven symbols, dark tone, on the default layer. */
export const AllTools: Story = {
  render: (args) => (
    <div style={row}>
      {tools.map((tool) => (
        <span key={tool} style={cell}>
          <ToolIcon {...args} tool={tool} />
          {toolNames[tool]}
        </span>
      ))}
    </div>
  ),
};

/** Light tone: each symbol on the ground of its own tool. The stroke is heavier here. */
export const OnToolGround: Story = {
  render: (args) => (
    <div style={row}>
      {tools.map((tool) => (
        <span
          key={tool}
          data-gds-tool={tool}
          style={{
            ...cell,
            padding: 'var(--gds-space-inset-md)',
            borderRadius: 'var(--gds-radius-container)',
            background: 'var(--gds-color-surface-tool-base)',
            color: 'var(--gds-color-content-on-tool-primary)',
          }}
        >
          <ToolIcon {...args} tool={tool} tone="light" />
          {toolNames[tool]}
        </span>
      ))}
    </div>
  ),
};

/** Accent tone: the symbol on a tile filled with the tool accent. Monitor's tile is light, so its symbol is dark. */
export const OnAccentTile: Story = {
  render: (args) => (
    <div style={row}>
      {tools.map((tool) => (
        <span
          key={tool}
          data-gds-tool={tool}
          style={{
            display: 'inline-flex',
            padding: 'var(--gds-space-inset-sm)',
            borderRadius: 'var(--gds-radius-control)',
            background: 'var(--gds-color-surface-tool-accent)',
          }}
        >
          <ToolIcon {...args} tool={tool} tone="accent" />
        </span>
      ))}
    </div>
  ),
};

export const Small: Story = { args: { size: 'sm' } };
