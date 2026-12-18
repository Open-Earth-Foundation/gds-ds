import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { PlanSectionCard } from './PlanSectionCard';
import { Link } from '../Link/Link';
import { Table } from '../Table/Table';
import { Tag } from '../Tag/Tag';

const meta = {
  title: 'Data/Plan section card',
  component: PlanSectionCard,
  args: {
    title: 'About the plan',
    meta: 'Riverton Climate Action Plan 2024–2035 · adopted 14 November 2024',
    value: '2024–2035',
    unit: 'Plan period',
    status: 'complete',
    headingLevel: 3,
  },
  argTypes: {
    status: { control: 'select', options: ['complete', 'in-progress', 'not-started'] },
    headingLevel: { control: 'select', options: [2, 3, 4] },
  },
} satisfies Meta<typeof PlanSectionCard>;
export default meta;
type Story = StoryObj<typeof meta>;

const fields = [
  { name: 'Plan title', value: 'Riverton Climate Action Plan 2024–2035', tag: 'Entered' },
  { name: 'Adopted on', value: '14 November 2024', tag: 'Entered' },
  { name: 'Plan period', value: '2024–2035', tag: 'Edited by you' },
];

function Fields() {
  return (
    <Table.Root>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Field</Table.HeaderCell>
          <Table.HeaderCell>Answer</Table.HeaderCell>
          <Table.HeaderCell>Status</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {fields.map((field) => (
          <Table.Row key={field.name}>
            <Table.RowHeader>{field.name}</Table.RowHeader>
            <Table.Cell>{field.value}</Table.Cell>
            <Table.Cell>
              <Tag variant="outline">{field.tag}</Tag>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}

const stack: CSSProperties = { display: 'grid', gap: 'var(--gds-space-gap-lg)' };
const inProgress = <Tag variant="attention">2 not in your plan</Tag>;
const notStarted = <Tag variant="dashed">Not started</Tag>;

/** Complete: the filled disc with a check, and no tag. */
export const Complete: Story = { args: { children: <Fields /> } };

/** In progress: the half-filled ring and an attention tag that says what is missing. */
export const InProgress: Story = {
  args: {
    status: 'in-progress',
    title: 'Mitigation targets',
    tag: inProgress,
    children: <Fields />,
  },
};

/** Not started: the dashed ring and a dashed tag. The tag says the status, so the icon has no name. */
export const NotStarted: Story = {
  args: {
    status: 'not-started',
    statusLabel: '',
    title: 'Adaptation goals',
    tag: notStarted,
    children: <Fields />,
  },
};

/** Open: the border of an active container, a divider and the body. */
export const Open: Story = { args: { defaultOpen: true, children: <Fields /> } };

/** The six Figma variants: closed and open, in each status. */
export const AllStates: Story = {
  render: (args) => (
    <div style={stack}>
      {[false, true].map((open) => (
        <div key={String(open)} style={stack}>
          <PlanSectionCard {...args} status="complete" defaultOpen={open}>
            <Fields />
          </PlanSectionCard>
          <PlanSectionCard {...args} status="in-progress" tag={inProgress} defaultOpen={open}>
            <Fields />
          </PlanSectionCard>
          <PlanSectionCard
            {...args}
            status="not-started"
            statusLabel=""
            tag={notStarted}
            defaultOpen={open}
          >
            <Fields />
          </PlanSectionCard>
        </div>
      ))}
    </div>
  ),
};

/** What the header shows follows what is given: no meta line, no unit, no figure. */
export const HeaderParts: Story = {
  render: (args) => (
    <div style={stack}>
      <PlanSectionCard {...args} meta={undefined} />
      <PlanSectionCard {...args} unit={undefined} />
      <PlanSectionCard {...args} value={undefined} unit={undefined} />
      <PlanSectionCard
        {...args}
        status="in-progress"
        tag={inProgress}
        title="A long section title that runs over more than one line when the card is narrow"
      />
    </div>
  ),
};

/** The body takes anything: here a table and a link. */
export const WithBodyContent: Story = {
  args: {
    defaultOpen: true,
    children: (
      <div style={stack}>
        <Fields />
        <Link variant="arrow" href="#plan">
          Open the plan document
        </Link>
      </div>
    ),
  },
};

/** The complete and in-progress icons take the colour of the tool the card sits in. */
export const InEachTool: Story = {
  render: (args) => (
    <div style={stack}>
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool} style={stack}>
          <PlanSectionCard {...args} title={toolNames[tool]} status="complete" />
          <PlanSectionCard
            {...args}
            title={toolNames[tool]}
            status="in-progress"
            tag={inProgress}
          />
        </div>
      ))}
    </div>
  ),
};
