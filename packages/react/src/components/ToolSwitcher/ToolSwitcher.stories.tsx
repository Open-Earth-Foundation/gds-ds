import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import type { Tool } from '@open-earth-foundation/gds-tokens';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { ToolSwitcher } from './ToolSwitcher';
import type { ToolSwitcherItem } from './ToolSwitcher';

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

/** The names, lines and states Figma draws on the final screens ("Z2 · App menu"). */
const apps: ToolSwitcherItem[] = [
  {
    tool: 'report',
    description: 'Report your city’s progress to the Global Covenant of Mayors',
    status: 'Draft · 2 of 6',
  },
  {
    tool: 'inventory',
    description: 'Create your inventory to plan and track progress',
    status: '1 change',
  },
  {
    tool: 'plan',
    description: 'Design your city’s climate action plan, one action at a time',
    status: 'Published',
  },
  {
    tool: 'risk-assessment',
    description: 'Assess vulnerability indicators and climate change hazards',
    status: 'In progress',
  },
  {
    tool: 'monitor',
    description: 'Keep an eye on your data and progress over time',
    status: 'Public',
  },
  {
    tool: 'knowledge',
    description: 'Find globally sourced and verified articles and papers',
    status: '3 new',
  },
];
const home = {
  label: 'Back to Riverton’s home',
  description: 'Your start page in Digital Service',
};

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

/** `view="panel"`: "Your apps", as Figma draws it on the final screens ("Z2 · App menu"). Press the pill to open it. */
export const Panel: Story = {
  args: { view: 'panel', tools: apps, home, context: 'Digital Service · Riverton' },
};

/** The panel, open: the card of the current tool has the thicker outline, and the row home is under the cards. */
export const PanelOpen: Story = {
  args: { ...Panel.args, defaultOpen: true },
  render: (args) => (
    <div style={{ minHeight: '60rem' }}>
      <Ground tool={args.tool}>
        <ToolSwitcher {...args} />
      </Ground>
    </div>
  ),
};

/** Without `tools` the panel holds all six apps by name, and the row home is the name of the service. */
export const PanelNamesOnly: Story = { args: { view: 'panel' } };
