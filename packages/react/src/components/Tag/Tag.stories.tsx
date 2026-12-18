import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { Tag } from './Tag';

const variants = ['outline', 'dashed', 'subtle', 'solid', 'attention'] as const;

const meta = {
  title: 'Core/Tag',
  component: Tag,
  args: { children: 'Label', variant: 'outline', on: 'default', dot: false },
  argTypes: {
    variant: { control: 'select', options: variants },
    on: { control: 'inline-radio', options: ['default', 'inverse'] },
  },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

const row = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--gds-space-gap-md)',
  alignItems: 'center',
} as const;
const inverse = {
  ...row,
  padding: 'var(--gds-space-inset-lg)',
  background: 'var(--gds-color-surface-inverse-base)',
} as const;

/** Figma Style=Outline, On=Default. */
export const Default: Story = {};

/** Outline: settled or final. */
export const Outline: Story = { args: { variant: 'outline', children: 'Approved' } };
/** Dashed: provisional. */
export const Dashed: Story = { args: { variant: 'dashed', children: 'Draft' } };
/** Subtle: a category. */
export const Subtle: Story = { args: { variant: 'subtle', children: 'Transport' } };
/** Solid: visibility or audience. */
export const Solid: Story = { args: { variant: 'solid', children: 'Public' } };
/** Attention: needs a look. It always has the dot. */
export const Attention: Story = { args: { variant: 'attention', children: '1 change' } };

/** The five styles as Figma draws them, with the same label. */
export const AllVariants: Story = {
  render: (args) => (
    <div style={row}>
      {variants.map((variant) => (
        <Tag key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
};

/** The five styles with the meaning each one carries. */
export const Meanings: Story = {
  render: (args) => (
    <div style={row}>
      <Tag {...args} variant="outline">
        Ready for report
      </Tag>
      <Tag {...args} variant="dashed">
        Prefilled
      </Tag>
      <Tag {...args} variant="subtle">
        Adaptation
      </Tag>
      <Tag {...args} variant="solid">
        Public
      </Tag>
      <Tag {...args} variant="attention">
        Not yet ready
      </Tag>
    </div>
  ),
};

/** Figma Leading dot: on. */
export const LeadingDot: Story = {
  args: { dot: true },
  render: (args) => (
    <div style={row}>
      {variants.map((variant) => (
        <Tag key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
};

/** Figma On=Inverse: on a dark panel. */
export const OnInverse: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-md)' }}>
      <div style={inverse}>
        {variants.map((variant) => (
          <Tag key={variant} {...args} variant={variant} />
        ))}
      </div>
      <div style={inverse}>
        {variants.map((variant) => (
          <Tag key={variant} {...args} variant={variant} dot />
        ))}
      </div>
    </div>
  ),
};

/** On=Inverse also works on the ground of every tool. The tag has no tool colour of its own. */
export const OnToolGrounds: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-sm)' }}>
      {tools.map((tool) => (
        <div
          key={tool}
          data-gds-tool={tool}
          style={{
            ...row,
            padding: 'var(--gds-space-inset-md)',
            background: 'var(--gds-color-surface-tool-base)',
          }}
        >
          {variants.map((variant) => (
            <Tag key={variant} {...args} variant={variant}>
              {variant === 'outline' ? toolNames[tool] : args.children}
            </Tag>
          ))}
        </div>
      ))}
    </div>
  ),
};
