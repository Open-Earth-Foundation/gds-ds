import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { RequirementItem } from './RequirementItem';
import { Link } from '../Link/Link';
import { Tag } from '../Tag/Tag';

const link = (
  <Link variant="arrow" href="#mitigation">
    Met in Mitigation
  </Link>
);

const meta = {
  title: 'Data/Requirement item',
  component: RequirementItem,
  args: { title: 'GHG inventory', status: 'met', meta: 'Reported 12 May 2027', link },
  argTypes: {
    status: { control: 'select', options: ['met', 'pending', 'not-reported'] },
    link: { control: false },
    tag: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 'var(--gds-size-layout-sidebar)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RequirementItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Met: Story = {};
export const Pending: Story = {
  args: { status: 'pending', meta: 'Sent for approval 2 June 2027' },
};
export const NotReported: Story = {
  args: { status: 'not-reported', meta: 'Not yet reported', link: undefined },
};
export const WithTag: Story = {
  args: { tag: <Tag variant="subtle">New this year</Tag> },
};
export const TitleOnly: Story = { args: { meta: undefined, link: undefined } };

const list = {
  display: 'grid',
  gap: 'var(--gds-space-gap-lg)',
  margin: 0,
  padding: 0,
  listStyle: 'none',
} as const;

/** The requirements of one badge are a list. The caller writes the `ul` and the `li`. */
export const Checklist: Story = {
  render: () => (
    <ul style={list} aria-label="Mitigation badge requirements">
      <li>
        <RequirementItem
          title="GHG inventory"
          status="met"
          meta="Reported 12 May 2027"
          link={link}
        />
      </li>
      <li>
        <RequirementItem
          title="Emissions reduction target"
          status="pending"
          meta="Sent for approval 2 June 2027"
          tag={<Tag variant="subtle">New this year</Tag>}
        />
      </li>
      <li>
        <RequirementItem
          title="Climate action plan"
          status="not-reported"
          meta="Not yet reported"
        />
      </li>
    </ul>
  ),
};

/** Met and pending take the colour of the tool they sit in. */
export const InEachTool: Story = {
  render: () => (
    <ul style={list}>
      {tools.map((tool, index) => (
        <li key={tool} data-gds-tool={tool}>
          <RequirementItem title={toolNames[tool]} status={index % 2 === 0 ? 'met' : 'pending'} />
        </li>
      ))}
    </ul>
  ),
};
