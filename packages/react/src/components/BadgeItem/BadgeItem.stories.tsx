import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { BadgeItem } from './BadgeItem';
import { Icon } from '../Icon/Icon';
import { IconObject } from '../IconObject/IconObject';

const earned = (
  <IconObject>
    <Icon name="check" />
  </IconObject>
);

const meta = {
  title: 'Data/Badge item',
  component: BadgeItem,
  args: {
    title: 'Mitigation badge',
    description: 'The city knows its emissions, has a target and a plan to cut them',
    icon: earned,
  },
  argTypes: { icon: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 'var(--gds-size-tooltip-max)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BadgeItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutDescription: Story = { args: { description: undefined } };

/** The small Icon object: Figma exposes its Size on the item. */
export const SmallMark: Story = {
  args: {
    icon: (
      <IconObject size="sm">
        <Icon name="check" />
      </IconObject>
    ),
  },
};

const list = {
  display: 'grid',
  gap: 'var(--gds-space-gap-md)',
  margin: 0,
  padding: 0,
  listStyle: 'none',
} as const;

/**
 * Badges are a list. The status of the Icon object says where each badge stands, and the words say
 * it too: the mark alone is decoration.
 */
export const Badges: Story = {
  render: () => (
    <ul style={list} aria-label="Commitments and recognition">
      <li>
        <BadgeItem
          title="Mitigation badge"
          description="Earned. The city knows its emissions, has a target and a plan to cut them"
          icon={earned}
        />
      </li>
      <li>
        <BadgeItem
          title="Adaptation badge"
          description="On approval. The city knows its climate risks, has goals and a plan to prepare"
          icon={
            <IconObject status="pending">
              <Icon name="check" />
            </IconObject>
          }
        />
      </li>
      <li>
        <BadgeItem
          title="Compliant badge 2027"
          description="Not yet earned. Both in place, awarded by the Global Covenant of Mayors"
          icon={<IconObject status="empty" />}
        />
      </li>
    </ul>
  ),
};

/** The mark takes the colour of the tool it sits in. */
export const InEachTool: Story = {
  render: () => (
    <ul style={list}>
      {tools.map((tool) => (
        <li key={tool} data-gds-tool={tool}>
          <BadgeItem title={toolNames[tool]} icon={earned} />
        </li>
      ))}
    </ul>
  ),
};
