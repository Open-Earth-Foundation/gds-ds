import type { Meta, StoryObj } from '@storybook/react-vite';
import { TotalCard } from './TotalCard';

const meta = {
  title: 'Data/Total card',
  component: TotalCard,
  args: {
    title: 'Total emissions 2026',
    meta: 'Excluding grid-supplied generation · IPPU & AFOLU not reported (NE) · 4,3 tCO₂e per capita',
    value: '1.477.300',
    unit: 'tCO₂e',
    headingLevel: 3,
  },
  argTypes: { headingLevel: { control: 'select', options: [2, 3, 4] } },
} satisfies Meta<typeof TotalCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The card is the inverse surface by itself. See "Emission section card / Stack with total" for the stack. */
export const Default: Story = {};

/** Show meta off. */
export const WithoutMeta: Story = { args: { meta: undefined } };

/** Show unit off. */
export const WithoutUnit: Story = { args: { unit: undefined } };

/** A long title and meta line wrap; the figure stays on one line. */
export const LongText: Story = {
  args: {
    title: 'Total emissions of the city in the reporting year 2026, all sectors',
    meta: 'Excluding grid-supplied generation · IPPU & AFOLU not reported (NE) · 4,3 tCO₂e per capita · Compared with 1.690.000 tCO₂e in the base year 2019',
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 'calc(var(--gds-size-layout-content-max) / 2)' }}>
        <Story />
      </div>
    ),
  ],
};
