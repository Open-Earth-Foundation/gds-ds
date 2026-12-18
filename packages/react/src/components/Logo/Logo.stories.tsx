import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools } from '@open-earth-foundation/gds-tokens';
import { Logo } from './Logo';

const meta = {
  title: 'Brand/Logo',
  component: Logo,
  args: { size: 'm' },
  argTypes: { size: { control: 'select', options: ['s', 'm'] } },
} satisfies Meta<typeof Logo>;
export default meta;
type Story = StoryObj<typeof meta>;

const onToolGround = {
  padding: 'var(--gds-space-inset-lg)',
  borderRadius: 'var(--gds-radius-container)',
  background: 'var(--gds-color-surface-tool-base)',
  color: 'var(--gds-color-content-on-tool-primary)',
} as const;

/** The logo sits on the tool ground, in the colour of the text there. */
export const Medium: Story = {
  render: (args) => (
    <div style={onToolGround}>
      <Logo {...args} />
    </div>
  ),
};
export const Small: Story = { ...Medium, args: { size: 's' } };

/** The same logo on the ground of each tool. */
export const OnEachTool: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-sm)' }}>
      {tools.map((tool) => (
        <div
          key={tool}
          data-gds-tool={tool}
          style={{
            padding: 'var(--gds-space-inset-md)',
            background: 'var(--gds-color-surface-tool-base)',
            color: 'var(--gds-color-content-on-tool-primary)',
          }}
        >
          <Logo {...args} size="s" />
        </div>
      ))}
    </div>
  ),
};
