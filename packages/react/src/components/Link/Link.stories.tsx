import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { Link } from './Link';
import type { LinkVariant } from './Link';

const meta = {
  title: 'Core/Link',
  component: Link,
  args: { children: 'Read the method', href: '#method', variant: 'underline', on: 'default' },
  argTypes: {
    variant: { control: 'select', options: ['underline', 'arrow', 'action', 'subtle'] },
    on: { control: 'select', options: ['default', 'inverse'] },
  },
} satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;

const variants: LinkVariant[] = ['underline', 'arrow', 'action', 'subtle'];

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--gds-space-gap-layout)',
  alignItems: 'flex-start',
};
const inverse: CSSProperties = {
  ...row,
  padding: 'var(--gds-space-inset-xl)',
  borderRadius: 'var(--gds-radius-container)',
  background: 'var(--gds-color-surface-inverse-base)',
};

/** A text link, with the yellow underline. */
export const Underline: Story = {};
/** A label and an arrow, for "go to" links. */
export const Arrow: Story = { args: { variant: 'arrow', children: 'See all actions' } };
/** The one prominent link of a view, with the yellow bar. */
export const Action: Story = { args: { variant: 'action', children: 'Review the inventory' } };
/** A quiet link in the secondary text colour. */
export const Subtle: Story = { args: { variant: 'subtle', children: 'Privacy' } };

export const AllVariants: Story = {
  args: { children: 'Link' },
  render: (args) => (
    <div style={row}>
      {variants.map((variant) => (
        <Link key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
};

/** On a dark panel the text is light. The accent stays yellow. */
export const OnInverse: Story = {
  args: { children: 'Link', on: 'inverse' },
  render: (args) => (
    <div style={inverse}>
      {variants.map((variant) => (
        <Link key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
};

/** The underline and subtle links sit in a sentence and wrap with it. */
export const InText: Story = {
  render: (args) => (
    <p
      style={{
        maxWidth: 'calc(var(--gds-size-measure-text) / 2)',
        margin: 0,
        font: 'var(--gds-type-body-s)',
        color: 'var(--gds-color-content-default-primary)',
      }}
    >
      The figures follow the Global Protocol for Community-Scale Greenhouse Gas Inventories.{' '}
      <Link {...args}>Read how each sector is calculated and where the data comes from</Link>, or
      see the{' '}
      <Link {...args} variant="subtle">
        list of sources
      </Link>
      .
    </p>
  ),
};

/** With `render` the link is another element, for example the link of a router. */
export const Rendered: Story = {
  args: { variant: 'arrow', children: 'Open the report', render: <a href="#report" /> },
};
