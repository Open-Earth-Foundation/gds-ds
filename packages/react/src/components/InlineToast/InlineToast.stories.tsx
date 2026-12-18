import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { Link } from '../Link/Link';
import { InlineToast } from './InlineToast';

const meta = {
  title: 'Data/Inline toast',
  component: InlineToast,
  parameters: { layout: 'padded' },
  args: {
    children:
      'Saved, and your Report 2027 draft is updated. On-road, direct, is 391.600 tCO₂e there.',
    meta: 'Edited by you, Thursday 20 May 2027 · was 487,2 TJ and 36.100 tCO₂e',
    action: (
      <Link variant="subtle" href="#restore">
        Restore the previous values
      </Link>
    ),
  },
} satisfies Meta<typeof InlineToast>;
export default meta;
type Story = StoryObj<typeof meta>;

/** As Figma draws it: the message, the meta and the link. */
export const Default: Story = {};

/** Figma Show link off. */
export const WithoutAction: Story = { args: { action: undefined } };

/** Figma Show meta off: the message alone. */
export const MessageOnly: Story = { args: { meta: undefined, action: undefined } };

/** In a narrow pane the message wraps and the link moves under the meta. */
export const Narrow: Story = {
  render: (args) => (
    <div style={{ maxWidth: 'var(--gds-size-dialog-md)' }}>
      <InlineToast {...args} />
    </div>
  ),
};

/** The mark takes the accent of the tool it sits in. */
export const AcrossTools: Story = {
  args: { children: 'Saved.', meta: 'Edited by you, today', action: undefined },
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-sm)' }}>
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool}>
          <InlineToast {...args} role="presentation">
            Saved in {toolNames[tool]}.
          </InlineToast>
        </div>
      ))}
    </div>
  ),
};
