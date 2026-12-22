import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { EmissionSectionCard } from './EmissionSectionCard';
import { Button } from '../Button/Button';
import { Link } from '../Link/Link';
import { Table } from '../Table/Table';
import { Tag } from '../Tag/Tag';
import { TotalCard } from '../TotalCard/TotalCard';

const meta = {
  title: 'Data/Emission section card',
  component: EmissionSectionCard,
  args: {
    title: 'Transportation',
    meta: 'Imported from Inventory 2026 (Ready for Report) · 12 May 2027',
    value: '466.300',
    unit: 'tCO₂e',
    figure: 'number',
    headingLevel: 3,
  },
  argTypes: {
    figure: { control: 'select', options: ['number', 'muted'] },
    headingLevel: { control: 'select', options: [2, 3, 4] },
  },
} satisfies Meta<typeof EmissionSectionCard>;
export default meta;
type Story = StoryObj<typeof meta>;

const rows = [
  { name: 'On-road transportation', source: 'Fuel sales, 2026', value: '412.900' },
  { name: 'Railways', source: 'Operator report', value: '31.200' },
  { name: 'Waterborne navigation', source: 'Port authority', value: '22.200' },
];

function SubSectors() {
  return (
    <Table.Root>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Sub-sector</Table.HeaderCell>
          <Table.HeaderCell>Source</Table.HeaderCell>
          <Table.HeaderCell>Status</Table.HeaderCell>
          <Table.HeaderCell numeric>tCO₂e</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map((row) => (
          <Table.Row key={row.name}>
            <Table.RowHeader>{row.name}</Table.RowHeader>
            <Table.Cell secondary>{row.source}</Table.Cell>
            <Table.Cell>
              <Tag variant="outline">Entered</Tag>
            </Table.Cell>
            <Table.Cell numeric>{row.value}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}

const stack: CSSProperties = { display: 'grid', gap: 'var(--gds-space-gap-lg)' };

/** Closed: the header only. Press anywhere on the header to open it. */
export const Closed: Story = { args: { children: <SubSectors /> } };

/** Open: the header and the body. The border is the one of an active container. */
export const Open: Story = { args: { defaultOpen: true, children: <SubSectors /> } };

/** Empty: open, with a message and an action in place of the body. The figure is muted. */
export const Empty: Story = {
  args: {
    title: 'Industrial processes & product use (IPPU)',
    defaultOpen: true,
    figure: 'muted',
    status: 'Not estimated (NE)',
    empty: 'Nothing here yet. Add the first figure to start this section.',
    emptyAction: (
      <Button variant="secondary" size="sm" arrow="right">
        Add figure
      </Button>
    ),
  },
};

/** Figure Muted: words in place of a number, for a section that is not reported. */
export const MutedFigure: Story = {
  args: {
    title: 'Agriculture, forestry & other land use (AFOLU)',
    figure: 'muted',
    status: 'Not estimated (NE)',
  },
};

/** The link after the meta line takes its own presses. The rest of the header opens the card. */
export const WithMetaLink: Story = {
  args: {
    meta: 'Imported from Inventory 2026 (Ready for Report) · 12 May 2027',
    metaLink: <Link href="#inventory">Open the inventory</Link>,
    children: <SubSectors />,
  },
};

/** What the header shows follows what is given: no meta line, no unit, no figure. */
export const HeaderParts: Story = {
  render: (args) => (
    <div style={stack}>
      <EmissionSectionCard {...args} meta={undefined} />
      <EmissionSectionCard {...args} unit={undefined} />
      <EmissionSectionCard {...args} value={undefined} unit={undefined} />
      <EmissionSectionCard
        {...args}
        title="A long section title that runs over more than one line when the card is narrow"
      />
    </div>
  ),
};

/** The heading level follows the outline of the page. The look does not change. */
export const HeadingLevel: Story = {
  args: { headingLevel: 2, title: 'Stationary energy', value: '992.600' },
};

/**
 * The page as Figma draws it: section cards one under the other, closed by the total card. Its small top
 * corners meet the cards; its bottom corners are the corners of the pane.
 */
export const StackWithTotal: Story = {
  render: () => (
    <div style={stack}>
      <EmissionSectionCard
        title="Stationary energy"
        meta="Imported from Inventory 2026 (Ready for Report) · 12 May 2027"
        value="992.600"
        unit="tCO₂e"
      >
        <SubSectors />
      </EmissionSectionCard>
      <EmissionSectionCard
        title="Transportation"
        meta="Imported from Inventory 2026 (Ready for Report) · 12 May 2027"
        value="466.300"
        unit="tCO₂e"
        defaultOpen
      >
        <SubSectors />
      </EmissionSectionCard>
      <EmissionSectionCard
        title="Industrial processes & product use (IPPU)"
        meta="Not part of Inventory 2026"
        figure="muted"
        status="Not estimated (NE)"
        empty="Nothing here yet. Add the first figure to start this section."
        emptyAction={
          <Button variant="secondary" size="sm" arrow="right">
            Add figure
          </Button>
        }
      />
      <TotalCard
        title="Total emissions 2026"
        meta="Excluding grid-supplied generation · IPPU & AFOLU not reported (NE) · 4,3 tCO₂e per capita"
        value="1.477.300"
        unit="tCO₂e"
      />
    </div>
  ),
};
