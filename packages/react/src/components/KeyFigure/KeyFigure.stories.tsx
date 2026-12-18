import type { Meta, StoryObj } from '@storybook/react-vite';
import { KeyFigure } from './KeyFigure';
import { Link } from '../Link/Link';

const panel = {
  padding: 'var(--gds-space-inset-xl)',
  background: 'var(--gds-color-surface-inverse-base)',
} as const;

const meta = {
  title: 'Data/Key figure',
  component: KeyFigure,
  args: {
    value: '1.478.000',
    description: 'tonnes CO₂e in 2026, down from 1.690.000 in 2019',
    action: (
      <Link variant="arrow" href="#emissions">
        Emissions
      </Link>
    ),
    divider: true,
    size: 'regular',
    on: 'default',
  },
  argTypes: {
    size: { control: 'select', options: ['regular', 'small'] },
    on: { control: 'select', options: ['default', 'inverse'] },
    action: { control: false },
  },
  // The dark panel follows the `on` arg, so a figure on the inverse layer is always shown on its ground.
  decorators: [
    (Story, { args }) => (
      <div style={args.on === 'inverse' ? panel : undefined}>
        <div style={{ width: 'calc(var(--gds-size-modal-sm) / 2)' }}>
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof KeyFigure>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { size: 'small' } };
export const WithoutAction: Story = { args: { action: undefined } };
export const WithoutDivider: Story = { args: { divider: false } };

/** On a dark panel the caller says so, on the figure and on its link. */
export const OnInverse: Story = {
  args: {
    on: 'inverse',
    action: (
      <Link variant="arrow" on="inverse" href="#emissions">
        Emissions
      </Link>
    ),
  },
};

export const OnInverseSmall: Story = {
  args: { ...OnInverse.args, size: 'small' },
};

/** Figures in a row share a height: the links line up however long each description is. */
export const Row: Story = {
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, calc(var(--gds-size-dialog-md) / 2))',
      }}
    >
      <KeyFigure {...args} />
      <KeyFigure
        {...args}
        value="12,6 %"
        description="lower than in 2019"
        action={
          <Link variant="arrow" href="#trend">
            Trend
          </Link>
        }
      />
      <KeyFigure
        {...args}
        value="5"
        description="sectors reported, of 5"
        action={
          <Link variant="arrow" href="#sectors">
            Sectors
          </Link>
        }
      />
    </div>
  ),
};

/** Not in Figma: a line that says where the number comes from. */
export const WithProvenance: Story = {
  args: { provenance: 'Reported, 2026 inventory' },
};

/** The parts published in 0.1.2 still work: label, unit and delta. Use `description` in new code. */
export const Deprecated: Story = {
  args: {
    label: 'Total emissions',
    value: '1.24',
    unit: 'MtCO₂e',
    delta: '−4.2 % vs 2023',
    deltaTone: 'good',
    provenance: 'Reported, 2024 inventory',
    description: undefined,
    action: undefined,
    divider: false,
  },
};
