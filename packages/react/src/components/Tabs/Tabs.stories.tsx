import type { Meta, StoryObj } from '@storybook/react-vite';
import type { On } from '../../on';
import { Tabs } from './Tabs';

function Sectors({ on }: { on?: On }) {
  return (
    <Tabs.Root defaultValue="stationary" on={on} style={{ maxWidth: 'var(--gds-size-modal-sm)' }}>
      <Tabs.List aria-label="Sectors">
        <Tabs.Tab value="stationary" count={12}>
          Stationary energy
        </Tabs.Tab>
        <Tabs.Tab value="transport" count={7}>
          Transport
        </Tabs.Tab>
        <Tabs.Tab value="waste" count={3}>
          Waste
        </Tabs.Tab>
        <Tabs.Tab value="afolu" disabled>
          AFOLU
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="stationary">Twelve sub-sectors, nine with data.</Tabs.Panel>
      <Tabs.Panel value="transport">Seven sub-sectors, all with data.</Tabs.Panel>
      <Tabs.Panel value="waste">Three sub-sectors, one estimated.</Tabs.Panel>
    </Tabs.Root>
  );
}

const meta = {
  title: 'Core/Tabs',
  component: Tabs.Root,
  argTypes: { on: { control: 'inline-radio', options: ['default', 'inverse'] } },
  render: (args) => <Sectors on={args.on} />,
} satisfies Meta<typeof Tabs.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Quiet text tabs. The selected one has a line under it; one tab is disabled. */
export const Default: Story = {};

/** On the inverse layer. The caller says so with `on`. */
export const OnInverse: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <div
      style={{
        padding: 'var(--gds-space-inset-lg)',
        background: 'var(--gds-color-surface-inverse-base)',
        color: 'var(--gds-color-content-on-inverse-primary)',
      }}
    >
      <Sectors on={args.on} />
    </div>
  ),
};

/** Without counts. */
export const LabelsOnly: Story = {
  render: (args) => (
    <Tabs.Root defaultValue="chart" on={args.on}>
      <Tabs.List aria-label="View">
        <Tabs.Tab value="chart">Chart</Tabs.Tab>
        <Tabs.Tab value="table">Table</Tabs.Tab>
        <Tabs.Tab value="method">Method</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="chart">Emissions by sector as a chart.</Tabs.Panel>
      <Tabs.Panel value="table">Emissions by sector as a table.</Tabs.Panel>
      <Tabs.Panel value="method">How the figures were calculated.</Tabs.Panel>
    </Tabs.Root>
  ),
};
