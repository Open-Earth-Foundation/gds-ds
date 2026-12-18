import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, iconNames } from './Icon';

const meta = {
  title: 'Core/Icon',
  component: Icon,
  args: { name: 'arrow-right', size: 'md' },
  argTypes: {
    name: { control: 'select', options: iconNames },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(5, auto)',
  gap: 'var(--gds-space-gap-lg)',
  font: 'var(--gds-type-label)',
  color: 'var(--gds-color-content-default-secondary)',
} as const;
const cell = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 'var(--gds-space-gap-sm)',
} as const;

/** The whole set. An icon takes the colour of the text around it. */
export const All: Story = {
  render: (args) => (
    <div style={grid}>
      {iconNames.map((name) => (
        <span key={name} style={cell}>
          <span style={{ color: 'var(--gds-color-content-default-primary)' }}>
            <Icon {...args} name={name} />
          </span>
          {name}
        </span>
      ))}
    </div>
  ),
};

/** 14, 16 and 28. The stroke stays 1.5 at every size. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 'var(--gds-space-gap-md)', alignItems: 'center' }}>
      <Icon {...args} size="sm" />
      <Icon {...args} size="md" />
      <Icon {...args} size="lg" />
    </div>
  ),
};

/** On a dark panel the icon follows the text colour of the inverse layer. */
export const OnInverse: Story = {
  render: (args) => (
    <div
      style={{
        display: 'flex',
        gap: 'var(--gds-space-gap-md)',
        padding: 'var(--gds-space-inset-lg)',
        borderRadius: 'var(--gds-radius-container)',
        background: 'var(--gds-color-surface-inverse-base)',
        color: 'var(--gds-color-content-on-inverse-primary)',
      }}
    >
      {iconNames.slice(0, 8).map((name) => (
        <Icon key={name} {...args} name={name} />
      ))}
    </div>
  ),
};

/** With a label the icon is an image with a name; without one it is hidden from assistive technology. */
export const Labelled: Story = { args: { name: 'check-circle', label: 'Complete' } };
