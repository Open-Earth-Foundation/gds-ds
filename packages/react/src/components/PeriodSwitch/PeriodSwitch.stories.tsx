import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { useState } from 'react';
import { PeriodSwitch } from './PeriodSwitch';

const meta = {
  title: 'Shell/Period switch',
  component: PeriodSwitch,
  args: { 'aria-label': 'Year', defaultValue: '2025' },
  render: (args) => (
    <PeriodSwitch {...args}>
      <PeriodSwitch.Option value="2025">2025</PeriodSwitch.Option>
      <PeriodSwitch.Option value="2026">2026</PeriodSwitch.Option>
      <PeriodSwitch.Option value="2027">2027</PeriodSwitch.Option>
    </PeriodSwitch>
  ),
} satisfies Meta<typeof PeriodSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;

const stack = {
  display: 'grid',
  gap: 'var(--gds-space-gap-md)',
  justifyItems: 'start',
} as const;
const row = { display: 'flex', gap: 'var(--gds-space-gap-md)', alignItems: 'center' } as const;

/** Figma `Selected = 1`. */
export const Default: Story = {};

/** Figma `Selected = 1 | 2 | 3`. */
export const Selected: Story = {
  render: (args) => (
    <div style={stack}>
      {['2025', '2026', '2027'].map((year) => (
        <PeriodSwitch key={year} {...args} defaultValue={year}>
          <PeriodSwitch.Option value="2025">2025</PeriodSwitch.Option>
          <PeriodSwitch.Option value="2026">2026</PeriodSwitch.Option>
          <PeriodSwitch.Option value="2027">2027</PeriodSwitch.Option>
        </PeriodSwitch>
      ))}
    </div>
  ),
};

/** The parent owns the selection. */
export const Controlled: Story = {
  render: function Render(args) {
    const [year, setYear] = useState('2026');
    return (
      <div style={row}>
        <PeriodSwitch {...args} defaultValue={undefined} value={year} onValueChange={setYear}>
          <PeriodSwitch.Option value="2025">2025</PeriodSwitch.Option>
          <PeriodSwitch.Option value="2026">2026</PeriodSwitch.Option>
          <PeriodSwitch.Option value="2027">2027</PeriodSwitch.Option>
        </PeriodSwitch>
        <span style={{ font: 'var(--gds-type-body-s)' }}>Showing {year}</span>
      </div>
    );
  },
};

/** Any number of options. Past five, use a select. */
export const Counts: Story = {
  render: (args) => (
    <div style={stack}>
      <PeriodSwitch {...args} defaultValue="2026">
        <PeriodSwitch.Option value="2025">2025</PeriodSwitch.Option>
        <PeriodSwitch.Option value="2026">2026</PeriodSwitch.Option>
      </PeriodSwitch>
      <PeriodSwitch {...args} defaultValue="2030">
        {['2026', '2027', '2028', '2029', '2030'].map((year) => (
          <PeriodSwitch.Option key={year} value={year}>
            {year}
          </PeriodSwitch.Option>
        ))}
      </PeriodSwitch>
      <PeriodSwitch {...args} aria-label="Period" defaultValue="q2">
        <PeriodSwitch.Option value="q1">Jan to Mar</PeriodSwitch.Option>
        <PeriodSwitch.Option value="q2">Apr to Jun</PeriodSwitch.Option>
        <PeriodSwitch.Option value="q3">Jul to Sep</PeriodSwitch.Option>
        <PeriodSwitch.Option value="q4">Oct to Dec</PeriodSwitch.Option>
      </PeriodSwitch>
    </div>
  ),
};

/** One period that cannot be chosen yet, and the whole switch disabled. */
export const Disabled: Story = {
  render: (args) => (
    <div style={stack}>
      <PeriodSwitch {...args}>
        <PeriodSwitch.Option value="2025">2025</PeriodSwitch.Option>
        <PeriodSwitch.Option value="2026">2026</PeriodSwitch.Option>
        <PeriodSwitch.Option value="2027" disabled>
          2027
        </PeriodSwitch.Option>
      </PeriodSwitch>
      <PeriodSwitch {...args} disabled>
        <PeriodSwitch.Option value="2025">2025</PeriodSwitch.Option>
        <PeriodSwitch.Option value="2026">2026</PeriodSwitch.Option>
        <PeriodSwitch.Option value="2027">2027</PeriodSwitch.Option>
      </PeriodSwitch>
    </div>
  ),
};

/** The selected period takes the accent of the tool it sits in. Monitor's accent is light, so its text is dark. */
export const AcrossTools: Story = {
  render: (args) => (
    <div style={stack}>
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool} style={row}>
          <PeriodSwitch {...args} aria-label={`Year, ${toolNames[tool]}`}>
            <PeriodSwitch.Option value="2025">2025</PeriodSwitch.Option>
            <PeriodSwitch.Option value="2026">2026</PeriodSwitch.Option>
            <PeriodSwitch.Option value="2027">2027</PeriodSwitch.Option>
          </PeriodSwitch>
          <span style={{ font: 'var(--gds-type-label)' }}>{toolNames[tool]}</span>
        </div>
      ))}
    </div>
  ),
};
