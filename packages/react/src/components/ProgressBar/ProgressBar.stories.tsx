import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { ProgressBar } from './ProgressBar';

// The props are a union (a bar has a label or an aria-label), so the stories are typed from the component.
const meta: Meta<typeof ProgressBar> = {
  title: 'Core/Progress bar',
  component: ProgressBar,
  args: { value: 50, 'aria-label': 'Inventory completed' },
  argTypes: { value: { control: { type: 'range', min: 0, max: 100, step: 1 } } },
  decorators: [
    (Story) => (
      <div style={{ width: 'var(--gds-size-dialog-md)' }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = {};
export const Empty: Story = { args: { value: 0 } };
export const Complete: Story = { args: { value: 100 } };

const stack = { display: 'grid', gap: 'var(--gds-space-gap-md)' } as const;

/** The eleven values of the Figma component. In code any value from 0 to 100 works. */
export const Values: Story = {
  render: () => (
    <div style={stack}>
      {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((value) => (
        <ProgressBar key={value} value={value} aria-label={`${value} percent`} />
      ))}
    </div>
  ),
};

/** A label you can see names the bar. Without one, pass `aria-label`. */
export const WithLabel: Story = {
  render: () => <ProgressBar value={70} label="7 of 10 sectors reported" />,
};

/** The bar is as wide as the place it is put in. The fill keeps its share. */
export const Widths: Story = {
  render: () => (
    <div style={stack}>
      <div style={{ width: 'var(--gds-size-layout-sidebar)' }}>
        <ProgressBar value={40} aria-label="Narrow" />
      </div>
      <ProgressBar value={40} aria-label="Wide" />
    </div>
  ),
};

/** The fill follows the tool. */
export const AcrossTools: Story = {
  render: () => (
    <div style={stack}>
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool}>
          <ProgressBar value={60} label={toolNames[tool]} />
        </div>
      ))}
    </div>
  ),
};
