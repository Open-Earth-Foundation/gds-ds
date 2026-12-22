import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools } from '@open-earth-foundation/gds-tokens';
import type { Tool } from '@open-earth-foundation/gds-tokens';
import type { ReactNode } from 'react';
import { Button } from '../Button/Button';
import { ToolSwitcher } from '../ToolSwitcher/ToolSwitcher';
import { TopBar } from './TopBar';

/** The tool ground the bar sits on, with the top padding of a page. */
function Ground({ children, tool }: { children: ReactNode; tool?: Tool }) {
  return (
    <div
      data-gds-tool={tool}
      style={{
        padding: 'var(--gds-space-inset-lg) var(--gds-space-page-edge)',
        background: 'var(--gds-color-surface-tool-base)',
      }}
    >
      {children}
    </div>
  );
}

const context = <TopBar.Context city="Riverton" line1="2027 report" line2="Open until 30 May" />;
const account = { name: 'Elena Vidal', initials: 'EV' };
const links = [
  { label: 'Cities', href: '#cities' },
  { label: 'Contact', href: '#contact' },
];

const meta = {
  title: 'Shell/Top bar',
  component: TopBar,
  parameters: { layout: 'fullscreen' },
  args: { type: 'tool', tool: 'report', context, account },
  argTypes: {
    tool: { control: 'select', options: tools },
    context: { control: false },
    toolSwitcher: { control: false },
    start: { control: false },
    signIn: { control: false },
  },
  render: (args) => (
    <Ground tool={args.tool}>
      <TopBar {...args} toolSwitcher={args.tool && <ToolSwitcher tool={args.tool} />} />
    </Ground>
  ),
} satisfies Meta<typeof TopBar>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Figma Type=Tool, Access=Signed in. */
export const Default: Story = {};

/** Figma "Show context" off: the start is empty and the lockup stays in the centre. */
export const WithoutContext: Story = { args: { context: undefined } };

/** One line beside the city (Figma "Show line 2" off), and a status line, which Figma does not draw. */
export const ContextLines: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-md)' }}>
      {[
        <TopBar.Context key="1" city="Riverton" line1="2027 report" />,
        <TopBar.Context key="2" city="Riverton" line1="Meridia" line2="3 inventories" />,
        <TopBar.Context key="3" city="Riverton" line1="2027 report" status="Working" />,
        <TopBar.Context key="4" city="Riverton" />,
      ].map((item) => (
        <Ground key={item.key} tool="report">
          <TopBar
            tool="report"
            context={item}
            toolSwitcher={<ToolSwitcher tool="report" />}
            account={account}
          />
        </Ground>
      ))}
    </div>
  ),
};

/** A back link in place of the context. Figma has the text "Back link" and no layer for it. */
export const BackLink: Story = {
  args: { start: <TopBar.BackLink href="#cities">All cities</TopBar.BackLink> },
};

/** The lockup and the account as links. Tab to see the focus ring on the tool ground. */
export const WithLinks: Story = {
  args: { homeHref: '#home', account: { ...account, href: '#account' } },
};

/** Figma Type=Digital Service, Access=Signed in: the service's own bar. The switcher reads "Tools". */
export const DigitalService: Story = {
  args: { type: 'digital-service', tool: 'digital-service' },
  render: (args) => (
    <Ground tool="digital-service">
      <TopBar
        {...args}
        toolSwitcher={
          <ToolSwitcher
            tool="digital-service"
            tools={tools.map((tool) =>
              tool === 'digital-service' ? { tool, label: 'Tools' } : { tool },
            )}
          />
        }
      />
    </Ground>
  ),
};

/** Figma Type=Digital Service, Access=Public: links and the sign-in button. */
export const Public: Story = {
  args: { type: 'digital-service', tool: 'digital-service', account: undefined },
  render: (args) => (
    <Ground tool="digital-service">
      <TopBar
        {...args}
        links={links}
        signIn={
          <Button variant="secondary" on="inverse">
            Sign in
          </Button>
        }
      />
    </Ground>
  ),
};

/** The bar follows the tool of the ancestor with `data-gds-tool`. */
export const AcrossTools: Story = {
  render: () => (
    <div style={{ display: 'grid' }}>
      {tools.map((tool) => (
        <Ground key={tool} tool={tool}>
          <TopBar
            type={tool === 'digital-service' ? 'digital-service' : 'tool'}
            tool={tool}
            context={context}
            toolSwitcher={<ToolSwitcher tool={tool} />}
            account={account}
          />
        </Ground>
      ))}
    </div>
  ),
};
