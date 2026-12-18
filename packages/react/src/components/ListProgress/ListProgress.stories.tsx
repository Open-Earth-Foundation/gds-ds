import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { ListProgress } from './ListProgress';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import { Link } from '../Link/Link';
import { Tag } from '../Tag/Tag';

const metaLine = 'Made ready 12 May 2027 by Maria Keller · Report 2027 (Draft) uses this version';

const actions = (
  <>
    <Button variant="tertiary" size="sm">
      Download
    </Button>
    <Button variant="tertiary" size="sm">
      Edit
    </Button>
    <Button variant="tertiary" size="sm">
      Overview
    </Button>
    <IconButton variant="tertiary" size="sm" aria-label="More actions">
      <Icon name="more" />
    </IconButton>
  </>
);

const list = { margin: 0, padding: 0, listStyle: 'none' } as const;
const divided = {
  borderBlockStart: 'var(--gds-border-width-default) solid var(--gds-color-line-divider-default)',
} as const;

const meta = {
  title: 'Data/List progress',
  component: ListProgress,
  args: {
    title: 'Emissions Inventory 2026',
    state: 'complete',
    tag: <Tag>Complete</Tag>,
    meta: metaLine,
  },
  argTypes: {
    state: { control: 'select', options: ['complete', 'in-progress', 'not-started'] },
    tag: { control: false },
    action: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 'var(--gds-size-measure-text)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ListProgress>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Complete: Story = {};
export const InProgress: Story = {
  args: { state: 'in-progress', tag: <Tag>In progress</Tag>, value: 50 },
};
export const NotStarted: Story = {
  args: { state: 'not-started', tag: <Tag variant="dashed">Not started</Tag> },
};
export const WithActions: Story = { args: { action: actions } };
export const WithoutMeta: Story = { args: { meta: undefined } };

/** No tag: the status icon carries the state and its name ("In progress"). */
export const WithoutTag: Story = { args: { state: 'in-progress', tag: undefined, value: 30 } };

/** The item leads somewhere: the link is the action. */
export const WithLink: Story = {
  args: {
    action: (
      <Link variant="arrow" href="#inventory-2026">
        Open
      </Link>
    ),
  },
};

/** Items are a list. The caller writes the `ul`, the `li` and the line between items. */
export const List: Story = {
  render: () => (
    <ul style={list}>
      <li>
        <ListProgress
          title="Emissions Inventory 2026"
          state="complete"
          tag={<Tag>Complete</Tag>}
          meta={metaLine}
          action={actions}
        />
      </li>
      <li style={divided}>
        <ListProgress
          title="Emissions Inventory 2025"
          state="in-progress"
          tag={<Tag>In progress</Tag>}
          value={50}
          meta="3 of 6 sectors have data · last edited 2 June 2027"
          action={actions}
        />
      </li>
      <li style={divided}>
        <ListProgress
          title="Emissions Inventory 2024"
          state="not-started"
          tag={<Tag variant="dashed">Not started</Tag>}
          meta="No data yet"
        />
      </li>
    </ul>
  ),
};

/** The status icon and the bar take the colour of the tool they sit in. */
export const InEachTool: Story = {
  render: () => (
    <ul style={list}>
      {tools.map((tool, index) => (
        <li key={tool} data-gds-tool={tool} style={index > 0 ? divided : undefined}>
          <ListProgress
            title={toolNames[tool]}
            state={index % 2 === 0 ? 'in-progress' : 'complete'}
            tag={<Tag>{index % 2 === 0 ? 'In progress' : 'Complete'}</Tag>}
            value={60}
          />
        </li>
      ))}
    </ul>
  ),
};
