import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import type { Tool } from '@open-earth-foundation/gds-tokens';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { ToolSwitcher } from './ToolSwitcher';

/** The tool ground the switcher sits on. */
function Ground({ children, tool }: { children: ReactNode; tool?: Tool }) {
  return (
    <div
      data-gds-tool={tool}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--gds-space-gap-md)',
        padding: 'var(--gds-space-inset-lg)',
        background: 'var(--gds-color-surface-tool-base)',
      }}
    >
      {children}
    </div>
  );
}

const meta = {
  title: 'Shell/Tool switcher',
  component: ToolSwitcher,
  parameters: { layout: 'fullscreen' },
  args: { tool: 'report' },
  argTypes: { tool: { control: 'select', options: tools } },
  render: (args) => (
    <Ground tool={args.tool}>
      <ToolSwitcher {...args} />
    </Ground>
  ),
} satisfies Meta<typeof ToolSwitcher>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Figma `State = Default`. Press it to open the list. */
export const Default: Story = {};

/** Figma `State = Open`: the chevron points up and the list of tools shows, with the current tool marked. */
export const Open: Story = {
  args: { defaultOpen: true },
  render: (args) => (
    <div style={{ minHeight: 'calc(var(--gds-size-control-lg) * 9)' }}>
      <Ground tool={args.tool}>
        <ToolSwitcher {...args} />
      </Ground>
    </div>
  ),
};

/** Without `href` an item calls `onToolChange`. The parent owns the current tool. */
export const Controlled: Story = {
  render: function Render(args) {
    const [tool, setTool] = useState<Tool>('report');
    return (
      <Ground tool={tool}>
        <ToolSwitcher {...args} tool={tool} onToolChange={setTool} />
      </Ground>
    );
  },
};

/** With `href` each item is a link, and the current one carries `aria-current="page"`. */
export const Links: Story = {
  args: {
    tool: 'inventory',
    tools: tools.map((tool) => ({ tool, href: `#${tool}` })),
  },
};

/** A shorter list with its own names. */
export const SomeTools: Story = {
  args: {
    tool: 'plan',
    tools: [
      { tool: 'digital-service', label: 'Home' },
      { tool: 'inventory' },
      { tool: 'plan', label: 'Climate Action Plan' },
    ],
  },
};

export const Disabled: Story = { args: { disabled: true } };

/** The pill reads the tool roles, so it follows the ground of the tool it sits in. */
export const AcrossTools: Story = {
  render: (args) => (
    <div style={{ display: 'grid' }}>
      {tools.map((tool) => (
        <Ground key={tool} tool={tool}>
          <ToolSwitcher {...args} tool={tool} aria-label={`Switch tool from ${toolNames[tool]}`} />
        </Ground>
      ))}
    </div>
  ),
};
