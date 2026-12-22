import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { Icon } from '../Icon/Icon';
import { IconObject } from './IconObject';

const meta = {
  title: 'Core/Icon object',
  component: IconObject,
  args: { size: 'lg', status: 'default', children: <Icon name="check" /> },
  argTypes: {
    size: { control: 'select', options: ['lg', 'sm'] },
    status: { control: 'select', options: ['default', 'pending', 'empty'] },
    children: { control: false },
  },
} satisfies Meta<typeof IconObject>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Pending: Story = { args: { status: 'pending' } };
export const Empty: Story = { args: { status: 'empty' } };
export const Small: Story = { args: { size: 'sm' } };

const row = { display: 'flex', gap: 'var(--gds-space-gap-xl)', alignItems: 'center' } as const;
const grid = { display: 'grid', gap: 'var(--gds-space-gap-xl)' } as const;

/** Two sizes by three statuses, as the Figma component lays them out. */
export const All: Story = {
  render: (args) => (
    <div style={grid}>
      {(['lg', 'sm'] as const).map((size) => (
        <div key={size} style={row}>
          <IconObject {...args} size={size} status="default" />
          <IconObject {...args} size={size} status="pending" />
          <IconObject {...args} size={size} status="empty" />
        </div>
      ))}
    </div>
  ),
};

/** Any icon of the set goes in the circle. The circle sets its size and colour. */
export const OtherIcons: Story = {
  render: (args) => (
    <div style={row}>
      {(['file', 'edit', 'search', 'plus'] as const).map((name) => (
        <IconObject key={name} {...args}>
          <Icon name={name} />
        </IconObject>
      ))}
    </div>
  ),
};

/** With the words next to it the circle is decoration. Alone, it takes a label. */
export const WithText: Story = {
  render: (args) => (
    <div
      style={{ display: 'grid', gap: 'var(--gds-space-gap-sm)', font: 'var(--gds-type-body-s)' }}
    >
      <span style={{ ...row, gap: 'var(--gds-space-gap-sm)' }}>
        <IconObject {...args} size="sm" /> Stationary energy, confirmed
      </span>
      <span style={{ ...row, gap: 'var(--gds-space-gap-sm)' }}>
        <IconObject {...args} size="sm" status="pending" /> Transportation, waiting for review
      </span>
      <span style={{ ...row, gap: 'var(--gds-space-gap-sm)' }}>
        <IconObject {...args} size="sm" status="empty" /> Waste, not started
      </span>
    </div>
  ),
};

/** The fill and the pending icon follow the tool. Monitor's fill is light, so its icon is dark. */
export const AcrossTools: Story = {
  render: (args) => (
    <div style={grid}>
      {tools.map((tool) => (
        <div
          key={tool}
          data-gds-tool={tool}
          style={{ ...row, gap: 'var(--gds-space-gap-md)', font: 'var(--gds-type-label)' }}
        >
          <IconObject {...args} status="default" />
          <IconObject {...args} status="pending" />
          <IconObject {...args} status="empty" />
          {toolNames[tool]}
        </div>
      ))}
    </div>
  ),
};
