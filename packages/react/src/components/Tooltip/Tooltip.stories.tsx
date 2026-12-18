import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip, TooltipProvider } from './Tooltip';
import type { TooltipCaret } from './Tooltip';
import { Button } from '../Button/Button';

const TEXT = 'All your apps are here. Switching never costs you your place.';

const meta = {
  title: 'Core/Tooltip',
  component: Tooltip,
  args: {
    content: TEXT,
    caret: 'top-start',
    children: <Button variant="secondary">Apps</Button>,
  },
  argTypes: {
    caret: { control: 'select', options: ['top-start', 'top-end', 'bottom-start', 'bottom-end'] },
    children: { control: false },
    side: { control: false },
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

const room = {
  display: 'flex',
  justifyContent: 'center',
  gap: 'var(--gds-space-gap-layout)',
  padding: 'var(--gds-space-page-margin) var(--gds-space-gap-layout)',
} as const;

/** Hover or focus the button. The bubble opens below it, with the caret at its start. */
export const Default: Story = {
  render: (args) => (
    <div style={room}>
      <Tooltip {...args} />
    </div>
  ),
};

/** The same tooltip held open, to look at it. */
export const Open: Story = {
  args: { open: true },
  render: (args) => (
    <div style={room}>
      <Tooltip {...args} />
    </div>
  ),
};

const carets: TooltipCaret[] = ['top-start', 'top-end', 'bottom-start', 'bottom-end'];

/** The four places of the caret. `top` puts the bubble below the trigger, `bottom` above it. */
export const Carets: Story = {
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, var(--gds-size-tooltip-max))',
        columnGap: 'var(--gds-space-gap-layout)',
        rowGap: 'calc(var(--gds-space-page-margin) * 2)',
        padding: 'var(--gds-space-page-margin) var(--gds-space-gap-layout)',
      }}
    >
      {carets.map((caret) => (
        <div
          key={caret}
          style={{ display: 'flex', justifyContent: caret.endsWith('end') ? 'end' : 'start' }}
        >
          <Tooltip {...args} caret={caret} open>
            <Button variant="secondary">{caret}</Button>
          </Tooltip>
        </div>
      ))}
    </div>
  ),
};

/** A short text makes a narrow bubble. A long one wraps at the widest the tooltip gets. */
export const ShortText: Story = {
  args: { open: true, content: 'Grid factor, 2024' },
  render: (args) => (
    <div style={room}>
      <Tooltip {...args} />
    </div>
  ),
};

/**
 * The tooltip has no inverse version. On a dark panel it is the same dark bubble, and only its shadow
 * sets it apart.
 */
export const OnInverse: Story = {
  args: { open: true },
  render: (args) => (
    <div
      style={{
        ...room,
        justifyContent: 'start',
        width: 'var(--gds-size-modal-sm)',
        background: 'var(--gds-color-surface-inverse-base)',
      }}
    >
      <Tooltip {...args}>
        <Button variant="secondary" on="inverse">
          Apps
        </Button>
      </Tooltip>
    </div>
  ),
};
