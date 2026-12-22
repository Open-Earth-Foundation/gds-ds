import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { IconButton } from './IconButton';
import type { IconButtonSize, IconButtonVariant } from './IconButton';
import { Icon } from '../Icon/Icon';

const meta = {
  title: 'Core/IconButton',
  component: IconButton,
  args: {
    'aria-label': 'Close',
    children: <Icon name="close" />,
    variant: 'primary',
    size: 'md',
    on: 'default',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['action', 'primary', 'secondary', 'tertiary', 'destructive'],
    },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    on: { control: 'select', options: ['default', 'inverse'] },
    children: { control: false },
  },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

const variants: IconButtonVariant[] = ['primary', 'secondary', 'action', 'tertiary', 'destructive'];
const sizes: IconButtonSize[] = ['lg', 'md', 'sm'];

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--gds-space-gap-lg)',
  alignItems: 'center',
};
const stack: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--gds-space-gap-lg)',
  alignItems: 'flex-start',
};
const inverse: CSSProperties = {
  ...stack,
  padding: 'var(--gds-space-inset-xl)',
  borderRadius: 'var(--gds-radius-container)',
  background: 'var(--gds-color-surface-inverse-base)',
};

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Action: Story = { args: { variant: 'action' } };
export const Tertiary: Story = { args: { variant: 'tertiary' } };
/** Not in Figma. For an action that removes data. */
export const Destructive: Story = { args: { variant: 'destructive' } };

/** L 56, M 44 and S 36. The icon is 16 at L and M and 14 at S. */
export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      {sizes.map((size) => (
        <IconButton key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

/** Any icon of the set. The name says what the button does, not what the icon shows. */
export const Icons: Story = {
  args: { variant: 'secondary' },
  render: (args) => (
    <div style={row}>
      <IconButton {...args} aria-label="Edit">
        <Icon name="edit" />
      </IconButton>
      <IconButton {...args} aria-label="More actions">
        <Icon name="more" />
      </IconButton>
      <IconButton {...args} aria-label="Search">
        <Icon name="search" />
      </IconButton>
      <IconButton {...args} aria-label="Add">
        <Icon name="plus" />
      </IconButton>
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <div style={row}>
      {variants.map((variant) => (
        <IconButton key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
};

/** On a dark panel. Secondary M on the inverse layer is the close button of panels and dialogs. */
export const OnInverse: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <div style={inverse}>
      <div style={row}>
        {variants.map((variant) => (
          <IconButton key={variant} {...args} variant={variant} />
        ))}
      </div>
      <div style={row}>
        <IconButton {...args} disabled />
        <IconButton {...args} variant="secondary" disabled />
      </div>
    </div>
  ),
};

/** Every style of the Figma component at every size. */
export const AllVariants: Story = {
  render: (args) => (
    <div style={stack}>
      <div style={{ ...stack, padding: 'var(--gds-space-inset-xl)' }}>
        {(['primary', 'secondary', 'action', 'tertiary'] as const).map((variant) => (
          <div key={variant} style={row}>
            {sizes.map((size) => (
              <IconButton key={size} {...args} variant={variant} size={size} />
            ))}
          </div>
        ))}
      </div>
      <div style={inverse}>
        {(['primary', 'secondary'] as const).map((variant) => (
          <div key={variant} style={row}>
            {sizes.map((size) => (
              <IconButton key={size} {...args} on="inverse" variant={variant} size={size} />
            ))}
          </div>
        ))}
      </div>
    </div>
  ),
};
