import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { ChartCard } from './ChartCard';

const sectors = [
  ['Stationary energy', 9, 9],
  ['Transportation', 7, 10],
  ['Waste', 4, 6],
  ['IPPU', 1, 4],
  ['AFOLU', 2, 5],
] as const;

/**
 * A stand-in for a chart: one row a sector, a filled block for each part that is estimated and a
 * dashed outline for each part that is not. A real chart comes from the charts
 * package. The text follows the chart text styles: the category name is Body S, the count under it
 * is Label S in the secondary colour.
 */
function CompletenessStandIn() {
  return (
    <div
      role="img"
      aria-label="Parts estimated per sector: stationary energy 9 of 9, transportation 7 of 10, waste 4 of 6, IPPU 1 of 4, AFOLU 2 of 5."
      style={{ display: 'grid', gap: 'var(--gds-space-gap-md)' }}
    >
      {sectors.map(([name, done, all]) => (
        <div
          key={name}
          style={{
            display: 'grid',
            gridTemplateColumns: 'calc(var(--gds-size-dialog-sm) / 2) minmax(0, 1fr)',
            alignItems: 'center',
            gap: 'var(--gds-space-gap-lg)',
          }}
        >
          <div style={{ display: 'grid', gap: 'var(--gds-space-gap-xs)' }}>
            <span style={{ font: 'var(--gds-type-body-s)' }}>{name}</span>
            <span
              style={{
                font: 'var(--gds-type-label-s)',
                letterSpacing: 'var(--gds-type-label-s-letter-spacing)',
                textTransform: 'uppercase',
                color: 'var(--gds-color-content-default-secondary)',
              }}
            >
              {done} of {all}
            </span>
          </div>
          <div
            aria-hidden
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(10, minmax(0, 1fr))',
              gap: 'var(--gds-space-gap-xs)',
            }}
          >
            {Array.from({ length: all }, (_, part) => (
              <div
                key={part}
                style={{
                  boxSizing: 'border-box',
                  height: 'var(--gds-size-control-check)',
                  borderRadius: 'var(--gds-radius-small)',
                  ...(part < done
                    ? { background: 'var(--gds-color-data-accent)' }
                    : {
                        border:
                          'var(--gds-border-width-control) dashed var(--gds-color-data-stipple)',
                      }),
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const legend = (
  <ChartCard.Legend>
    <ChartCard.LegendItem>Estimated</ChartCard.LegendItem>
    <ChartCard.LegendItem variant="stipple">Not estimated (NE)</ChartCard.LegendItem>
  </ChartCard.Legend>
);

const meta = {
  title: 'Data/Chart card',
  component: ChartCard,
  args: {
    eyebrow: 'Completeness',
    subtitle: 'Parts estimated per sector',
    children: <CompletenessStandIn />,
    divider: true,
  },
  argTypes: {
    children: { control: false },
    footer: { control: false },
  },
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      // The width Figma draws the card at: 864.
      <div
        style={{
          maxWidth: 'calc(var(--gds-size-measure-text) + 2 * var(--gds-space-inset-xl))',
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ChartCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Head and chart. */
export const Default: Story = {};

/** The footer holds the legend, under a line. */
export const WithFooter: Story = { args: { footer: legend } };

/** The footer without its line. */
export const WithoutDivider: Story = { args: { footer: legend, divider: false } };

export const WithoutSubtitle: Story = { args: { subtitle: undefined, footer: legend } };

/** Without a head the card has no visible name: pass `aria-label`. */
export const WithoutHead: Story = {
  args: {
    eyebrow: undefined,
    subtitle: undefined,
    footer: legend,
    'aria-label': 'Completeness: parts estimated per sector',
  },
};

/** A legend key takes the colour its series has in the chart. Pass a data token. */
export const LegendWithSeriesColours: Story = {
  args: {
    eyebrow: 'Emissions by sector',
    subtitle: 'Tonnes CO₂e a year',
    footer: (
      <ChartCard.Legend>
        <ChartCard.LegendItem color="var(--gds-color-data-sector-stationary-energy)">
          Stationary energy
        </ChartCard.LegendItem>
        <ChartCard.LegendItem color="var(--gds-color-data-sector-transportation)">
          Transportation
        </ChartCard.LegendItem>
        <ChartCard.LegendItem color="var(--gds-color-data-sector-waste)">
          Waste
        </ChartCard.LegendItem>
        <ChartCard.LegendItem color="var(--gds-color-data-sector-ippu)">IPPU</ChartCard.LegendItem>
        <ChartCard.LegendItem color="var(--gds-color-data-sector-afolu)">
          AFOLU
        </ChartCard.LegendItem>
        <ChartCard.LegendItem variant="stipple">Not estimated (NE)</ChartCard.LegendItem>
      </ChartCard.Legend>
    ),
  },
};

/**
 * The source of a chart goes below the card, not inside it: Body S in the secondary colour.
 */
export const WithSourceBelow: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-sm)' }}>
      <ChartCard {...args} footer={legend} />
      <p
        style={{
          margin: 0,
          font: 'var(--gds-type-body-s)',
          color: 'var(--gds-color-content-default-secondary)',
        }}
      >
        1 block = 1 part of the inventory · your working copy, 20 May 2027
      </p>
    </div>
  ),
};

/** The filled key and the bars take the colour of the tool the card sits in. */
export const InEachTool: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-lg)' }}>
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool}>
          <ChartCard {...args} eyebrow={toolNames[tool]} footer={legend} />
        </div>
      ))}
    </div>
  ),
};
