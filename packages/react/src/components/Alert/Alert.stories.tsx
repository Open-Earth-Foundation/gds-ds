import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { Banner } from '../Banner/Banner';
import { Button } from '../Button/Button';
import { Alert } from './Alert';

const meta = {
  title: 'Core/Alert',
  component: Alert,
  args: {
    kind: 'info',
    size: 'regular',
    title: 'Reporting window opens 1 February',
    children: 'You can keep editing until then. Submitted data is locked for review.',
  },
  argTypes: {
    kind: { control: 'select', options: ['info', 'good', 'warning', 'critical'] },
    size: { control: 'select', options: ['regular', 'small'] },
    action: { control: false },
  },
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

const stack: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--gds-space-gap-lg)',
};

export const Info: Story = {};
export const Good: Story = {
  args: {
    kind: 'good',
    title: 'Inventory submitted',
    children: 'Your reviewer has been notified.',
  },
};
export const Warning: Story = {
  args: {
    kind: 'warning',
    title: '3 sub-sectors have no data',
    children: 'They will be reported as "not estimated" unless you add a value or a notation key.',
    action: <Button variant="secondary">Review</Button>,
  },
};
export const Critical: Story = {
  args: {
    kind: 'critical',
    title: 'Import failed',
    children: 'Row 42 has a unit the template does not accept.',
  },
};

/** Small, for a card, a form or a pane. The button is the small one. */
export const Small: Story = {
  args: { size: 'small' },
  render: (args) => (
    <div style={stack}>
      <Alert {...args} />
      <Alert {...args} kind="good" title="Inventory submitted">
        Your reviewer has been notified.
      </Alert>
      <Alert
        {...args}
        kind="warning"
        title="3 sub-sectors have no data"
        action={
          <Button variant="secondary" size="sm">
            Review
          </Button>
        }
      >
        They will be reported as &quot;not estimated&quot; unless you add a value or a notation key.
      </Alert>
      <Alert {...args} kind="critical" title="Import failed">
        Row 42 has a unit the template does not accept.
      </Alert>
    </div>
  ),
};

/** A title alone is enough when it says everything. */
export const TitleOnly: Story = {
  args: { kind: 'good', size: 'small', title: 'Saved', children: undefined },
};

/** The two siblings. A Banner reports a state of the work; an Alert reports a status. Same shape. */
export const BesideBanner: Story = {
  render: (args) => (
    <div style={stack}>
      <Banner
        variant="subtle"
        title="Working"
        description="Report 2027 keeps using the 12 May version"
        action={<Button variant="secondary">Make ready for Report</Button>}
      />
      <Alert
        {...args}
        kind="warning"
        title="3 sub-sectors have no data"
        action={<Button variant="secondary">Review</Button>}
      >
        They will be reported as &quot;not estimated&quot;.
      </Alert>
      <Banner
        variant="subtle"
        size="small"
        title="Working"
        description="Report 2027 keeps using the 12 May version"
        action={
          <Button variant="secondary" size="sm">
            Make ready for Report
          </Button>
        }
      />
      <Alert
        {...args}
        size="small"
        kind="warning"
        title="3 sub-sectors have no data"
        action={
          <Button variant="secondary" size="sm">
            Review
          </Button>
        }
      >
        They will be reported as &quot;not estimated&quot;.
      </Alert>
    </div>
  ),
};

/** In a narrow pane the action goes under the text. */
export const Narrow: Story = {
  args: {
    kind: 'warning',
    size: 'small',
    title: '3 sub-sectors have no data',
    children: 'They will be reported as "not estimated".',
    action: (
      <Button variant="secondary" size="sm">
        Review sub-sectors
      </Button>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ width: 'var(--gds-size-dialog-md)', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
};
