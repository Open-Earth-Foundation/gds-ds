import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { ConfirmationBadge } from './ConfirmationBadge';

const meta = {
  title: 'Core/ConfirmationBadge',
  component: ConfirmationBadge,
  args: { children: 'Saved' },
} satisfies Meta<typeof ConfirmationBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The one Figma variant, with its label "Saved". */
export const Default: Story = {};

/** It takes the accent of the tool it sits in. Monitor's accent is light, so its text is dark. */
export const AcrossTools: Story = {
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'max-content max-content',
        gap: 'var(--gds-space-gap-sm) var(--gds-space-gap-md)',
        alignItems: 'center',
        font: 'var(--gds-type-body-s)',
      }}
    >
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool} style={{ display: 'contents' }}>
          <span>{toolNames[tool]}</span>
          <span>
            <ConfirmationBadge {...args} />
          </span>
        </div>
      ))}
    </div>
  ),
};

/** Where it goes: next to the value that was just saved in place. */
export const AfterAnInlineSave: Story = {
  render: (args) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--gds-space-gap-sm)',
        font: 'var(--gds-type-body-m)',
      }}
    >
      <span>Population: 1,204,000</span>
      <ConfirmationBadge {...args} />
    </div>
  ),
};
