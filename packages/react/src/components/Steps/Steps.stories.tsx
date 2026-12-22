import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import type { ReactNode } from 'react';
import { Steps } from './Steps';

const meta = {
  title: 'Shell/Steps',
  component: Steps,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Steps>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The tool ground the steps sit on, and the top of the pane the current step joins. */
function Ground({ children, tool }: { children: ReactNode; tool?: string }) {
  return (
    <div data-gds-tool={tool}>
      <div
        style={{
          padding: 'var(--gds-space-inset-md) var(--gds-space-inset-lg) 0',
          background: 'var(--gds-color-surface-tool-base)',
        }}
      >
        {children}
      </div>
      <div
        style={{
          padding: 'var(--gds-space-inset-lg)',
          background: 'var(--gds-color-surface-default-subtle)',
          color: 'var(--gds-color-content-default-secondary)',
          font: 'var(--gds-type-body-s)',
        }}
      >
        The pane of the current step
      </div>
    </div>
  );
}

const stack = { display: 'grid', gap: 'var(--gds-space-gap-lg)' } as const;

const labels = [
  'City Profile',
  'Emissions Inventory',
  'Risk Assessment',
  'Climate Action Plan',
  'Progress & Outcomes',
  'Review & Submit',
  'Publish',
];

/** A row of `count` steps as Figma draws it: the first is current, two are complete, one is half done. */
function Row({ count }: { count: number }) {
  return (
    <Steps aria-label={`Workflow of ${count} steps`}>
      <Steps.Step href="#overview" current status={`2 of ${count - 1} sections`}>
        Overview
      </Steps.Step>
      {labels.slice(0, count - 1).map((label, i) =>
        i < 2 ? (
          <Steps.Step key={label} href={`#${i}`} progress="complete" status="Complete">
            {label}
          </Steps.Step>
        ) : i === 2 ? (
          <Steps.Step key={label} href={`#${i}`} progress="in-progress" status="In progress">
            {label}
          </Steps.Step>
        ) : (
          <Steps.Step key={label} href={`#${i}`} progress="not-started" status="Not started">
            {label}
          </Steps.Step>
        ),
      )}
    </Steps>
  );
}

/** Five steps, as in Figma `Steps = 5`. */
export const Default: Story = {
  args: { children: null },
  render: () => (
    <Ground>
      <Row count={5} />
    </Ground>
  ),
};

/** Five to eight steps share the width. */
export const Counts: Story = {
  args: { children: null },
  render: () => (
    <div style={stack}>
      {[5, 6, 7, 8].map((count) => (
        <Ground key={count}>
          <Row count={count} />
        </Ground>
      ))}
    </div>
  ),
};

/** Every `progress` on a default step: no line, not started, a quarter, half, three quarters, complete. */
export const Progress: Story = {
  args: { children: null },
  render: () => (
    <Ground>
      <Steps aria-label="Progress of a default step">
        <Steps.Step href="#current" current status="Current">
          Overview
        </Steps.Step>
        <Steps.Step href="#none" status="No progress">
          Step
        </Steps.Step>
        <Steps.Step href="#not-started" progress="not-started" status="Not started">
          Step
        </Steps.Step>
        <Steps.Step href="#25" progress="in-progress" value={25} status="In progress">
          Step
        </Steps.Step>
        <Steps.Step href="#50" progress="in-progress" value={50} status="In progress">
          Step
        </Steps.Step>
        <Steps.Step href="#75" progress="in-progress" value={75} status="In progress">
          Step
        </Steps.Step>
        <Steps.Step href="#complete" progress="complete" status="Complete">
          Step
        </Steps.Step>
      </Steps>
    </Ground>
  ),
};

/** The current step: editing shows the dot before the status and no line; saved shows the full line. */
export const Current: Story = {
  args: { children: null },
  render: () => (
    <div style={stack}>
      <Ground>
        <Steps aria-label="Current step, editing">
          <Steps.Step href="#a" progress="complete" status="Complete">
            City Profile
          </Steps.Step>
          <Steps.Step href="#b" current progress="editing" status="Editing">
            Emissions Inventory
          </Steps.Step>
          <Steps.Step href="#c" progress="not-started" status="Not started">
            Risk Assessment
          </Steps.Step>
        </Steps>
      </Ground>
      <Ground>
        <Steps aria-label="Current step, saved">
          <Steps.Step href="#a" progress="complete" status="Complete">
            City Profile
          </Steps.Step>
          <Steps.Step href="#b" current progress="saved" status="Saved">
            Emissions Inventory
          </Steps.Step>
          <Steps.Step href="#c" progress="not-started" status="Not started">
            Risk Assessment
          </Steps.Step>
        </Steps>
      </Ground>
      <Ground>
        <Steps aria-label="Current step, in progress">
          <Steps.Step href="#a" progress="complete" status="Complete">
            City Profile
          </Steps.Step>
          <Steps.Step href="#b" current progress="in-progress" value={25} status="1 of 4 sections">
            Emissions Inventory
          </Steps.Step>
          <Steps.Step href="#c" progress="not-started" status="Not started">
            Risk Assessment
          </Steps.Step>
        </Steps>
      </Ground>
    </div>
  ),
};

/** The attention dot: after the label on a default step, before the status on the current one. */
export const Signal: Story = {
  args: { children: null },
  render: () => (
    <Ground>
      <Steps aria-label="Steps that need attention">
        <Steps.Step href="#a" current signal="2 answers missing" status="2 answers missing">
          Overview
        </Steps.Step>
        <Steps.Step href="#b" progress="in-progress" value={75} status="In progress" signal>
          City Profile
        </Steps.Step>
        <Steps.Step href="#c" progress="not-started" status="Not started">
          Emissions Inventory
        </Steps.Step>
      </Steps>
    </Ground>
  ),
};

/** Long labels stay on one line and are cut with an ellipsis. */
export const LongLabels: Story = {
  args: { children: null },
  render: () => (
    <div style={{ maxWidth: 'var(--gds-size-modal-sm)' }}>
      <Ground>
        <Steps aria-label="Narrow steps">
          <Steps.Step href="#a" current status="2 of 4 sections">
            Overview of the city
          </Steps.Step>
          <Steps.Step href="#b" progress="complete" status="Complete">
            Emissions Inventory
          </Steps.Step>
          <Steps.Step href="#c" progress="in-progress" status="In progress" signal>
            Climate Risk Assessment
          </Steps.Step>
          <Steps.Step href="#d" progress="not-started" status="Not started">
            Climate Action Plan
          </Steps.Step>
        </Steps>
      </Ground>
    </div>
  ),
};

/** Each tool, on its own ground. Only the ground changes: the steps read the tool roles. */
export const AcrossTools: Story = {
  args: { children: null },
  render: () => (
    <div style={stack}>
      {tools.map((tool) => (
        <Ground key={tool} tool={tool}>
          <Steps aria-label={`${toolNames[tool]} steps`}>
            <Steps.Step href="#a" current progress="editing" status="Editing">
              {toolNames[tool]}
            </Steps.Step>
            <Steps.Step href="#b" progress="complete" status="Complete">
              City Profile
            </Steps.Step>
            <Steps.Step href="#c" progress="in-progress" status="In progress" signal>
              Risk Assessment
            </Steps.Step>
            <Steps.Step href="#d" progress="not-started" status="Not started">
              Climate Action Plan
            </Steps.Step>
          </Steps>
        </Ground>
      ))}
    </div>
  ),
};
