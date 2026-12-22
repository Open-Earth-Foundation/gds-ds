import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import { Button } from './Button';
import type { ButtonSize, ButtonVariant } from './Button';
import { Icon } from '../Icon/Icon';

const meta = {
  title: 'Core/Button',
  component: Button,
  args: { children: 'Continue', variant: 'primary', size: 'md', on: 'default' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['action', 'primary', 'secondary', 'tertiary', 'destructive'],
    },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    on: { control: 'select', options: ['default', 'inverse'] },
    arrow: { control: 'select', options: [undefined, 'left', 'right'] },
    dropdown: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

const variants: ButtonVariant[] = ['action', 'primary', 'secondary', 'tertiary', 'destructive'];
const sizes: ButtonSize[] = ['lg', 'md', 'sm'];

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
const Inverse = ({ children }: { children: ReactNode }) => <div style={inverse}>{children}</div>;

/** Black: the main next step on a page. */
export const Primary: Story = { args: { arrow: 'right' } };
/** Yellow: resolves something that needs you. At most one per view, next to a yellow signal. */
export const Action: Story = { args: { variant: 'action', arrow: 'right', children: 'Resolve' } };
/** Outline: an alternative to the main step. */
export const Secondary: Story = { args: { variant: 'secondary', children: 'Save draft' } };
/** Text and arrow: navigation. */
export const Tertiary: Story = {
  args: { variant: 'tertiary', arrow: 'right', children: 'See all actions' },
};
/** Not in Figma. For an action that removes data. */
export const Destructive: Story = {
  args: { variant: 'destructive', children: 'Delete inventory' },
};

/** L 56 at page level, M 44 in cards, S 36 inline in tables and lists. */
export const Sizes: Story = {
  args: { arrow: 'right' },
  render: (args) => (
    <div style={row}>
      {sizes.map((size) => (
        <Button key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

/** The arrow sits after the label, or before it for a way back. */
export const Arrows: Story = {
  args: { variant: 'secondary' },
  render: (args) => (
    <div style={row}>
      <Button {...args} arrow="left">
        Back
      </Button>
      <Button {...args} arrow="right">
        Next
      </Button>
    </div>
  ),
};

/** Any icon of the set can sit before or after the label. */
export const WithIcon: Story = {
  args: { variant: 'secondary', iconStart: <Icon name="plus" />, children: 'Add action' },
};

/** A button that opens a menu carries a chevron. */
export const Dropdown: Story = {
  args: { variant: 'secondary', dropdown: true, children: 'Export' },
};
/**
 * While its menu is open the chevron points up and the ring shows. The look reads `data-popup-open`
 * and `aria-expanded`, so the button works as the trigger of a Base UI menu.
 */
export const DropdownOpen: Story = {
  args: { dropdown: true, children: 'Export', 'aria-expanded': true },
  render: (args) => (
    <div style={{ ...row, padding: 'var(--gds-space-inset-md)' }}>
      {(['action', 'primary', 'secondary', 'tertiary'] as const).map((variant) => (
        <Button key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <div style={row}>
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
};

/** On a dark panel. Figma "Inverse primary" is `primary` with `on="inverse"`, "Inverse secondary" is `secondary`. */
export const OnInverse: Story = {
  args: { on: 'inverse', arrow: 'right' },
  render: (args) => (
    <Inverse>
      <div style={row}>
        {variants.map((variant) => (
          <Button key={variant} {...args} variant={variant} />
        ))}
      </div>
      <div style={row}>
        <Button {...args} arrow={undefined} dropdown>
          Export
        </Button>
        <Button {...args} arrow={undefined} variant="secondary" dropdown aria-expanded>
          Export
        </Button>
        <Button {...args} disabled>
          Continue
        </Button>
        <Button {...args} variant="secondary" disabled>
          Continue
        </Button>
      </div>
    </Inverse>
  ),
};

/** Every style of the Figma component at every size, with the arrow, as a dropdown and open. */
export const AllVariants: Story = {
  args: { children: 'Button' },
  render: (args) => {
    const grid = (on: 'default' | 'inverse', list: readonly ButtonVariant[]) =>
      list.map((variant) => (
        <div key={`${on}-${variant}`} style={{ ...row, gap: 'var(--gds-space-gap-layout)' }}>
          {(['arrow', 'dropdown', 'open'] as const).map((type) => (
            <div key={type} style={{ ...row, gap: 'var(--gds-space-gap-xl)' }}>
              {sizes.map((size) => (
                <Button
                  key={size}
                  {...args}
                  on={on}
                  variant={variant}
                  size={size}
                  arrow={type === 'arrow' ? 'right' : undefined}
                  dropdown={type !== 'arrow'}
                  aria-expanded={type === 'open' ? true : undefined}
                />
              ))}
            </div>
          ))}
        </div>
      ));
    return (
      <div style={stack}>
        <div style={{ ...stack, padding: 'var(--gds-space-inset-xl)' }}>
          {grid('default', ['action', 'primary', 'secondary', 'tertiary'])}
        </div>
        <Inverse>{grid('inverse', ['primary', 'secondary'])}</Inverse>
      </div>
    );
  },
};

/** A label is always one line. Where the space is too narrow it ends in an ellipsis; it never wraps. */
export const LongLabel: Story = {
  args: { children: 'Download the consolidated inventory' },
  render: (args) => (
    <div style={{ width: 'calc(var(--gds-size-measure-text) / 4)' }}>
      <Button {...args} />
    </div>
  ),
};

/** Deprecated. `iconOnly` still works; new code uses `IconButton`. */
export const IconOnly: Story = {
  args: {
    variant: 'secondary',
    iconOnly: true,
    'aria-label': 'Close',
    children: <Icon name="close" />,
  },
};
