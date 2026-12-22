import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools } from '@open-earth-foundation/gds-tokens';
import type { Tool } from '@open-earth-foundation/gds-tokens';
import { useEffect, useState } from 'react';
import { Steps } from '../Steps/Steps';
import { ToolSwitcher } from '../ToolSwitcher/ToolSwitcher';
import { TopBar } from '../TopBar/TopBar';
import { CompactHeader } from './CompactHeader';

const labels = [
  'Overview',
  'Stationary energy',
  'Transportation',
  'Waste',
  'IPPU',
  'AFOLU',
  'Review',
  'Make ready',
];
const account = { name: 'Elena Vidal', initials: 'EV' };

function Bar({ tool = 'report', count = 5 }: { tool?: Tool; count?: number }) {
  return (
    <CompactHeader
      tool={tool}
      navLabel="Steps"
      toolSwitcher={<ToolSwitcher tool={tool} compact />}
      account={account}
    >
      {labels.slice(0, count).map((label, index) => (
        <CompactHeader.Segment key={label} href={`#${label}`} current={index === 0}>
          {label}
        </CompactHeader.Segment>
      ))}
    </CompactHeader>
  );
}

const meta = {
  title: 'Shell/Compact header',
  component: CompactHeader,
  parameters: { layout: 'fullscreen' },
  args: { tool: 'report', children: null },
  argTypes: {
    tool: { control: 'select', options: tools },
    children: { control: false },
    toolSwitcher: { control: false },
    account: { control: false },
  },
  render: (args) => (
    <div data-gds-tool={args.tool}>
      <Bar tool={args.tool} />
    </div>
  ),
} satisfies Meta<typeof CompactHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Figma Steps=5. */
export const Default: Story = {};

/** Figma Steps = 5, 6, 7 and 8. The bar takes any number: the segments share the width. */
export const StepCounts: Story = {
  render: () => (
    <div data-gds-tool="inventory" style={{ display: 'grid', gap: 'var(--gds-space-gap-md)' }}>
      {[3, 5, 6, 7, 8].map((count) => (
        <Bar key={count} tool="inventory" count={count} />
      ))}
    </div>
  ),
};

/** A step in the middle is current. Hover a segment and Tab through them to see the states. */
export const CurrentInTheMiddle: Story = {
  render: () => (
    <div data-gds-tool="report">
      <CompactHeader tool="report" homeHref="#home" account={{ ...account, href: '#account' }}>
        {labels.slice(0, 5).map((label, index) => (
          <CompactHeader.Segment key={label} href={`#${label}`} current={index === 2}>
            {label}
          </CompactHeader.Segment>
        ))}
      </CompactHeader>
    </div>
  ),
};

/** The bar follows the tool of the ancestor with `data-gds-tool`. */
export const AcrossTools: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-md)' }}>
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool}>
          <Bar tool={tool} />
        </div>
      ))}
    </div>
  ),
};

/**
 * How an application shows it: the bar is fixed to the top and shown once the page has scrolled
 * past about 80 px. The story listens to scroll; the component does not. Scroll the frame.
 */
export const ShownOnScroll: Story = {
  render: function Scrolled() {
    const [slim, setSlim] = useState(false);
    useEffect(() => {
      const onScroll = () => setSlim(window.scrollY > 80);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);
    const steps = labels.slice(0, 5);
    return (
      <div data-gds-tool="inventory" style={{ background: 'var(--gds-color-surface-tool-base)' }}>
        <div
          hidden={!slim}
          style={{ position: 'fixed', inset: '0 0 auto', zIndex: 'var(--gds-z-sticky)' }}
        >
          <CompactHeader
            tool="inventory"
            navLabel="Inventory steps"
            toolSwitcher={<ToolSwitcher tool="inventory" compact />}
            account={account}
          >
            {steps.map((label, index) => (
              <CompactHeader.Segment key={label} href={`#${label}`} current={index === 1}>
                {label}
              </CompactHeader.Segment>
            ))}
          </CompactHeader>
        </div>
        <div
          style={{
            display: 'grid',
            gap: 'var(--gds-space-gap-lg)',
            padding: 'var(--gds-space-inset-lg) var(--gds-space-page-edge) 0',
          }}
        >
          <TopBar
            tool="inventory"
            context={<TopBar.Context city="Riverton" line1="Meridia" line2="3 inventories" />}
            toolSwitcher={<ToolSwitcher tool="inventory" compact />}
            account={account}
          />
          <div>
            <Steps aria-label="Inventory steps">
              {steps.map((label, index) => (
                <Steps.Step key={label} href={`#${label}`} current={index === 1}>
                  {label}
                </Steps.Step>
              ))}
            </Steps>
            <div
              style={{
                minHeight: '200vh',
                borderRadius: 'var(--gds-radius-pane)',
                background: 'var(--gds-color-surface-default-subtle)',
              }}
            />
          </div>
        </div>
      </div>
    );
  },
};
