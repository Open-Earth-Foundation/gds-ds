import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { ConfirmationBadge } from '../ConfirmationBadge/ConfirmationBadge';
import { MissingValue } from '../MissingValue/MissingValue';
import { Tag } from '../Tag/Tag';
import { TextField } from '../TextField/TextField';
import { FieldRow } from './FieldRow';

const states = ['default', 'editing', 'saved', 'missing-value', 'read-only'] as const;
const title = 'Contributes to energy access or poverty objectives';

const meta = {
  title: 'Data/Field row',
  component: FieldRow,
  // A row takes the width it is given, so the story gives it the page.
  parameters: { layout: 'padded' },
  args: { title, children: 'Yes', state: 'default' },
  argTypes: {
    state: { control: 'select', options: states },
    children: { control: 'text' },
    note: { control: 'text' },
    actions: { control: false },
    status: { control: false },
  },
} satisfies Meta<typeof FieldRow>;
export default meta;
type Story = StoryObj<typeof meta>;

const saveAndCancel = (
  <>
    <Button size="sm">Save</Button>
    <Button size="sm" variant="secondary">
      Cancel
    </Button>
  </>
);

/** Figma State=Default: the title and the value. Hover is the control's own: the row does not change. */
export const Default: Story = {};

/**
 * Figma State=Editing: the control takes the width of the row, Save and Cancel follow it.
 * The field keeps its own label, off the screen, so it has a name of its own.
 */
export const Editing: Story = {
  args: {
    state: 'editing',
    children: <TextField label={title} hideLabel defaultValue="Yes" />,
    actions: saveAndCancel,
  },
};

/** Figma State=Saved: the confirmation sits next to the value it confirms. */
export const Saved: Story = {
  args: { state: 'saved', status: <ConfirmationBadge>Saved</ConfirmationBadge> },
};

/**
 * Figma State=Missing value: the flag sits at the end of the row.
 * The value slot holds `MissingValue`, so the row never shows a blank.
 */
export const Missing: Story = {
  name: 'Missing value',
  args: {
    state: 'missing-value',
    children: <MissingValue reason="pending">not entered yet</MissingValue>,
    status: <Tag variant="attention">Missing value</Tag>,
  },
};

/** Figma State=Read-only: the value as text, nothing to press. */
export const ReadOnly: Story = { args: { state: 'read-only' } };

/** A note under the title says what the reader needs to know about the row. Not drawn in Figma. */
export const WithNote: Story = {
  args: {
    title: 'Heating oil',
    note: 'Your inventory does not split this out.',
    children: '30.200 tCO₂e',
    state: 'read-only',
  },
};

/** The rows of one list: the title column has the same width in each, so the values line up. */
export const List: Story = {
  render: () => (
    <div>
      <FieldRow title="Contributes to energy access or poverty objectives">Yes</FieldRow>
      <FieldRow
        title="Funding status"
        state="saved"
        status={<ConfirmationBadge>Saved</ConfirmationBadge>}
      >
        Partially secured
      </FieldRow>
      <FieldRow title="Lead department" state="editing" actions={saveAndCancel}>
        <TextField label="Lead department" hideLabel defaultValue="Energy and climate office" />
      </FieldRow>
      <FieldRow
        title="Year the action starts"
        state="missing-value"
        status={<Tag variant="attention">Missing value</Tag>}
      >
        <MissingValue reason="pending">not entered yet</MissingValue>
      </FieldRow>
      <FieldRow
        title="Heating oil"
        note="Your inventory does not split this out."
        state="read-only"
      >
        <MissingValue reason="included-elsewhere" />
      </FieldRow>
      <FieldRow title="Reported by" state="read-only">
        Meridia Energy Agency
      </FieldRow>
    </div>
  ),
};
