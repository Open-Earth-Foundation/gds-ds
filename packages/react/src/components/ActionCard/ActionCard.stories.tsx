import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { useState } from 'react';
import { Tag } from '../Tag/Tag';
import { ActionCard } from './ActionCard';

const meta = {
  title: 'Data/Action card',
  component: ActionCard,
  args: {
    title: 'District heating decarbonisation',
    progress: 'complete',
    sectorTag: <Tag variant="subtle">Energy &amp; buildings</Tag>,
    linkedTarget: 'Linked target',
    headingLevel: 3,
    children: 'The steps of the action, the owner and the evidence go here.',
  },
  argTypes: {
    progress: { control: 'select', options: ['complete', 'in-progress', 'not-started'] },
    headingLevel: { control: 'inline-radio', options: [2, 3, 4] },
    tag: { control: false },
    sectorTag: { control: false },
  },
} satisfies Meta<typeof ActionCard>;
export default meta;
type Story = StoryObj<typeof meta>;

const list = { display: 'grid', gap: 'var(--gds-space-gap-md)' } as const;

/** Figma State=Closed, Progress=Complete. A complete action has no attention tag. */
export const Default: Story = {};

/** Figma Progress=In progress: the half circle and an attention tag that says what is missing. */
export const InProgress: Story = {
  args: { progress: 'in-progress', tag: <Tag variant="attention">2 actions missing</Tag> },
};

/** Figma Progress=Not started: the dashed circle and an attention tag. */
export const NotStarted: Story = {
  args: { progress: 'not-started', tag: <Tag variant="attention">3 actions missing</Tag> },
};

/** Figma State=Open: the active border, a divider and the body. */
export const Open: Story = {
  args: {
    defaultOpen: true,
    progress: 'in-progress',
    tag: <Tag variant="attention">2 actions missing</Tag>,
  },
};

/** The sector tag and the linked target show only when they are given. */
export const TitleOnly: Story = {
  args: { sectorTag: undefined, linkedTarget: undefined, progress: undefined },
};

/** A long title wraps; the tags and the linked target keep their width. */
export const LongTitle: Story = {
  args: {
    title:
      'Decarbonise the district heating network of the inner city and the harbour district by replacing the gas boilers',
    progress: 'in-progress',
    tag: <Tag variant="attention">2 actions missing</Tag>,
  },
};

/** A list of actions, as on the plan page. Hover a head to see the tint. Tab to see the focus. */
export const InAList: Story = {
  render: (args) => (
    <div style={list}>
      <ActionCard {...args} title="District heating decarbonisation" progress="complete" />
      <ActionCard
        {...args}
        title="Bus fleet electrification"
        progress="in-progress"
        tag={<Tag variant="attention">2 actions missing</Tag>}
        sectorTag={<Tag variant="subtle">Transport</Tag>}
        defaultOpen
      />
      <ActionCard
        {...args}
        title="Organic waste collection"
        progress="not-started"
        tag={<Tag variant="attention">3 actions missing</Tag>}
        sectorTag={<Tag variant="subtle">Waste</Tag>}
      />
    </div>
  ),
};

/** The application holds the open state. */
export const Controlled: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    return (
      <div style={list}>
        <ActionCard {...args} open={open} onOpenChange={setOpen} />
        <p style={{ margin: 0, font: 'var(--gds-type-body-s)' }}>{open ? 'Open' : 'Closed'}</p>
      </div>
    );
  },
};

/** The status icon takes the colour of the tool. The border of an open card is the same in every tool. */
export const InEachTool: Story = {
  render: (args) => (
    <div style={list}>
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool}>
          <ActionCard
            {...args}
            title={toolNames[tool]}
            progress="in-progress"
            tag={<Tag variant="attention">2 actions missing</Tag>}
          />
        </div>
      ))}
    </div>
  ),
};
