import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { ReportYear } from './ReportYear';

const meta = {
  title: 'Data/Report year',
  component: ReportYear,
  args: { year: '2026', state: 'carried-in', label: 'Carried in' },
  argTypes: {
    state: { control: 'select', options: ['carried-in', 'no-report', 'approved', 'draft'] },
  },
} satisfies Meta<typeof ReportYear>;
export default meta;
type Story = StoryObj<typeof meta>;

export const CarriedIn: Story = {};
export const NoReport: Story = { args: { state: 'no-report', label: 'No report' } };
export const Approved: Story = { args: { state: 'approved', label: 'Approved' } };
export const Draft: Story = { args: { state: 'draft', label: 'Draft' } };
export const WithoutLabel: Story = { args: { state: 'approved', label: undefined } };

const row = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--gds-space-gap-layout)',
  margin: 0,
  padding: 0,
  listStyle: 'none',
} as const;

/** The reporting years of a city, oldest first. The years are a list, so the count is announced. */
export const Timeline: Story = {
  render: () => (
    <ol style={row} aria-label="Reporting years">
      <li>
        <ReportYear year="2024" state="carried-in" label="Carried in" />
      </li>
      <li>
        <ReportYear year="2025" state="no-report" label="No report" />
      </li>
      <li>
        <ReportYear year="2026" state="approved" label="Approved" />
      </li>
      <li>
        <ReportYear year="2027" state="draft" label="Draft" />
      </li>
    </ol>
  ),
};

/** The approved disc takes the colour of the tool it sits in. */
export const InEachTool: Story = {
  render: () => (
    <div style={row}>
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool}>
          <ReportYear year="2026" state="approved" label={toolNames[tool]} />
        </div>
      ))}
    </div>
  ),
};
