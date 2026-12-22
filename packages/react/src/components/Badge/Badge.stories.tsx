import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';
import { Tag } from '../Tag/Tag';

const kinds = ['good', 'warning', 'critical', 'info', 'neutral', 'ai'] as const;
const words = {
  good: 'Approved',
  warning: '3 missing',
  critical: 'Rejected',
  info: 'In review',
  neutral: 'Not started',
  ai: 'AI suggested',
} as const;

const row = {
  display: 'flex',
  gap: 'var(--gds-space-gap-sm)',
  flexWrap: 'wrap',
  alignItems: 'center',
} as const;
const stack = { display: 'grid', gap: 'var(--gds-space-gap-md)' } as const;

const meta = {
  title: 'Core/Badge',
  component: Badge,
  args: { children: 'In review', kind: 'info', variant: 'subtle', dot: true },
  argTypes: {
    kind: { control: 'select', options: kinds },
    variant: { control: 'select', options: ['subtle', 'solid'] },
  },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Every kind, subtle and solid, with the dot. */
export const AllKinds: Story = {
  render: () => (
    <div style={stack}>
      {(['subtle', 'solid'] as const).map((variant) => (
        <div key={variant} style={row}>
          {kinds.map((kind) => (
            <Badge key={kind} kind={kind} variant={variant} dot>
              {words[kind]}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};

/** Without the dot the word and the colour carry the status. */
export const WithoutDot: Story = {
  render: () => (
    <div style={stack}>
      {(['subtle', 'solid'] as const).map((variant) => (
        <div key={variant} style={row}>
          {kinds.map((kind) => (
            <Badge key={kind} kind={kind} variant={variant}>
              {words[kind]}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};

/** On a dark panel use the solid variant: the tints are made for the light ground. */
export const OnInverse: Story = {
  render: () => (
    <div
      style={{
        ...row,
        padding: 'var(--gds-space-inset-lg)',
        background: 'var(--gds-color-surface-inverse-base)',
      }}
    >
      {kinds.map((kind) => (
        <Badge key={kind} kind={kind} variant="solid" dot>
          {words[kind]}
        </Badge>
      ))}
    </div>
  ),
};

/**
 * Badge and Tag share one shape. A Tag says what a thing is, in the brand's own colours. A Badge
 * says how it went: good, warning, critical, info.
 */
export const BesideTag: Story = {
  render: () => (
    <div style={stack}>
      <div style={row}>
        <Tag variant="outline">Ready for report</Tag>
        <Tag variant="dashed">Draft</Tag>
        <Tag variant="subtle">Transport</Tag>
        <Tag variant="solid">Public</Tag>
        <Tag variant="attention">1 change</Tag>
      </div>
      <div style={row}>
        <Badge kind="good">Approved</Badge>
        <Badge kind="warning">3 missing</Badge>
        <Badge kind="critical">Rejected</Badge>
        <Badge kind="info">In review</Badge>
      </div>
    </div>
  ),
};

/** A label is always one line. Where the space is too narrow it ends in an ellipsis; it never wraps. */
export const LongLabel: Story = {
  args: { children: 'Waiting for the data owner to confirm' },
  render: (args) => (
    <div style={{ width: 'calc(var(--gds-size-measure-text) / 4)' }}>
      <Badge {...args} />
    </div>
  ),
};
