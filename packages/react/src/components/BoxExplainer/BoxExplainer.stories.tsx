import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { BoxExplainer } from './BoxExplainer';
import { BadgeItem } from '../BadgeItem/BadgeItem';
import { ChartCard } from '../ChartCard/ChartCard';
import { Icon } from '../Icon/Icon';
import { IconObject } from '../IconObject/IconObject';
import { Link } from '../Link/Link';
import { Tag } from '../Tag/Tag';

// The width Figma draws the box at: 360.
const box = { width: 'calc(var(--gds-size-dialog-sm) + var(--gds-space-gap-xl))' } as const;

const earned = (
  <IconObject>
    <Icon name="check" />
  </IconObject>
);

const badges = [
  <BadgeItem
    key="mitigation"
    title="Mitigation badge"
    description="The city knows its emissions, has a target and a plan to cut them"
    icon={earned}
  />,
  <BadgeItem
    key="adaptation"
    title="Adaptation badge"
    description="The city knows its climate risks, has goals and a plan to prepare"
    icon={earned}
  />,
  <BadgeItem
    key="compliant"
    title="Compliant badge 2027"
    description="Both in place, awarded by the Global Covenant of Mayors"
    icon={earned}
  />,
];

const badgesLink = (
  <Link variant="arrow" href="#badges">
    What the badges mean
  </Link>
);

const meta = {
  title: 'Data/Box explainer',
  component: BoxExplainer,
  args: {
    container: 'card',
    eyebrow: 'Since inventory 2025',
    tag: <Tag>Ready for report</Tag>,
    title: 'Tonnes CO₂e a year',
    value: '−43.000',
    unit: 'tCO₂e',
    change: '1.521.000 → 1.478.000',
    changeNote: '−2,8% from 2025',
    explanation:
      'A check before you make the inventory ready: a jump from one inventory to the next is worth a second look.',
  },
  argTypes: {
    container: { control: 'inline-radio', options: ['card', 'plain'] },
    tag: { control: false },
  },
  // A story is drawn at the width of the Figma box, unless it says it is wide.
  decorators: [
    (Story, { parameters }) =>
      parameters.wide ? (
        <Story />
      ) : (
        <div style={box}>
          <Story />
        </div>
      ),
  ],
} satisfies Meta<typeof BoxExplainer>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Container=Card: a box of its own. */
export const Default: Story = {};

/** Container=Plain: a column with a line at its start edge. It sits inside a card. */
export const Plain: Story = { args: { container: 'plain' } };

/** Every part but the figure is optional. A part shows when its content is given. */
export const FigureOnly: Story = {
  args: {
    tag: undefined,
    title: undefined,
    change: undefined,
    changeNote: undefined,
    explanation: undefined,
  },
};

export const WithoutTag: Story = { args: { tag: undefined } };

export const WithoutChangeNote: Story = { args: { changeNote: undefined } };

/** Box explainer · Badges, Container=Card: a list of badges, an explanation and a link. */
export const Badges: Story = {
  render: () => (
    <BoxExplainer.Badges
      eyebrow="Commitments and recognition"
      explanation="Riverton joined the Global Covenant of Mayors in March 2023."
      link={badgesLink}
    >
      {badges}
    </BoxExplainer.Badges>
  ),
};

/** Box explainer · Badges, Container=Plain. */
export const BadgesPlain: Story = {
  render: () => (
    <BoxExplainer.Badges
      container="plain"
      eyebrow="Commitments and recognition"
      explanation="Riverton joined the Global Covenant of Mayors in March 2023."
      link={badgesLink}
    >
      {badges}
    </BoxExplainer.Badges>
  ),
};

/** Two badges and no footer: the list takes as many items as it is given. */
export const BadgesWithoutFooter: Story = {
  render: () => (
    <BoxExplainer.Badges eyebrow="Commitments and recognition">
      {badges.slice(0, 2)}
    </BoxExplainer.Badges>
  ),
};

/** The badge circles take the colour of the tool the box sits in. */
export const BadgesInEachTool: Story = {
  parameters: { layout: 'padded', wide: true },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(auto-fill, minmax(${box.width}, 1fr))`,
        gap: 'var(--gds-space-gap-lg)',
      }}
    >
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool} style={{ display: 'grid' }}>
          <BoxExplainer.Badges eyebrow={toolNames[tool]}>{badges.slice(0, 2)}</BoxExplainer.Badges>
        </div>
      ))}
    </div>
  ),
};

const years = [
  ['2019', 100],
  ['2020', 94],
  ['2021', 96],
  ['2022', 93],
  ['2023', 91],
  ['2024', 90.5],
  ['2025', 90],
  ['2026', 87.5],
] as const;

/** A stand-in for a chart: one bar a year. A real chart comes from the charts package. */
function BarsStandIn() {
  return (
    <div
      role="img"
      aria-label="Bar chart, 2019 to 2026. Emissions fall from 1.690.000 to 1.478.000 tonnes CO₂e."
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${years.length}, 1fr)`,
        gridTemplateRows: '1fr auto',
        columnGap: 'var(--gds-space-gap-md)',
        rowGap: 'var(--gds-space-gap-sm)',
        height: '100%',
        minHeight: 'calc(var(--gds-size-dialog-sm) / 2)',
      }}
    >
      {years.map(([year, share]) => (
        <div key={year} style={{ display: 'flex', alignItems: 'flex-end', gridRow: 1 }}>
          <div
            style={{
              width: '100%',
              height: `${share}%`,
              borderRadius: 'var(--gds-radius-small) var(--gds-radius-small) 0 0',
              background: 'var(--gds-color-data-accent)',
            }}
          />
        </div>
      ))}
      {years.map(([year]) => (
        <span
          key={year}
          style={{
            gridRow: 2,
            font: 'var(--gds-type-body-s)',
            textAlign: 'center',
          }}
        >
          {year}
        </span>
      ))}
    </div>
  );
}

/**
 * A chart card and a box explainer side by side. The row gives both the same height, and the
 * explanation stays at the bottom of the box.
 */
export const BesideChartCard: Story = {
  parameters: { layout: 'padded', wide: true },
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `minmax(0, 1fr) ${box.width}`,
        alignItems: 'stretch',
        gap: 'var(--gds-space-gap-lg)',
      }}
    >
      <ChartCard eyebrow="Emissions against the targets" subtitle="Tonnes CO₂e a year">
        <BarsStandIn />
      </ChartCard>
      <BoxExplainer {...args} />
    </div>
  ),
};

/** Container=Plain inside a card: the chart and the explainer share one card, with a line between them. */
export const PlainInsideACard: Story = {
  parameters: { layout: 'padded', wide: true },
  render: (args) => (
    <ChartCard eyebrow="Emissions against the targets" subtitle="Tonnes CO₂e a year">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `minmax(0, 1fr) ${box.width}`,
          gap: 'var(--gds-space-gap-lg)',
          height: '100%',
        }}
      >
        <BarsStandIn />
        <BoxExplainer {...args} container="plain" />
      </div>
    </ChartCard>
  ),
};
