import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Tag } from '../Tag/Tag';
import { InlineEdit } from './InlineEdit';

const meta = {
  title: 'Core/Inline edit',
  component: InlineEdit,
  args: {
    label: 'Area',
    defaultValue: '187 km²',
    placeholder: 'Add value',
    width: 'fill',
    on: 'default',
    tag: <Tag variant="dashed">Prefilled</Tag>,
  },
  argTypes: {
    width: { control: 'inline-radio', options: ['fill', 'hug'] },
    on: { control: 'select', options: ['default', 'inverse'] },
    tag: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 'var(--gds-size-modal-sm)', maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InlineEdit>;
export default meta;
type Story = StoryObj<typeof meta>;

const stack: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 'var(--gds-space-gap-lg)',
};
const inverse: CSSProperties = {
  ...stack,
  alignItems: 'stretch',
  padding: 'var(--gds-space-inset-lg)',
  borderRadius: 'var(--gds-radius-container)',
  background: 'var(--gds-color-surface-inverse-base)',
};

/** The value on its underline. Hover it: the underline gets stronger. Click it, or press Enter on it, to edit. */
export const Default: Story = {};

/** Figma "Empty": the placeholder, the edit icon and the strong underline say there is a value to add. */
export const Empty: Story = { args: { defaultValue: '' } };

/** Figma "Editing": the value is a field with Save and Cancel. Enter saves, Escape cancels. */
export const Editing: Story = { args: { defaultEditing: true } };

/** Figma "Saved": the confirmation badge, the tag "Edited by you" and the helper line. */
export const Saved: Story = {
  args: {
    saved: 'Saved',
    tag: <Tag>Edited by you</Tag>,
    description: 'Updated by you, 17 May 2027 · was 185 km²',
  },
};

/** Figma "Read-only": plain text. No underline, not editable. */
export const ReadOnly: Story = { args: { readOnly: true } };

/** Figma "Show suffix": a note after the value, at rest and while editing. */
export const WithSuffix: Story = {
  args: { suffix: '2026 estimate' },
  render: (args) => (
    <div style={{ ...stack, alignItems: 'stretch' }}>
      <InlineEdit {...args} />
      <InlineEdit {...args} defaultEditing />
    </div>
  ),
};

/** Figma "Show label" off: the label leaves the screen and stays the name of the value. */
export const HiddenLabel: Story = { args: { hideLabel: true } };

/** Figma "Width = Hug": as wide as its value. The open field always fills. */
export const Hug: Story = {
  args: { width: 'hug' },
  render: (args) => (
    <div style={stack}>
      <InlineEdit {...args} />
      <InlineEdit {...args} defaultValue="" />
      <InlineEdit {...args} saved="Saved" tag={<Tag>Edited by you</Tag>} />
      <InlineEdit {...args} readOnly />
    </div>
  ),
};

/** The whole flow: edit, save, and the app answers with the badge, the tag and the helper. */
export const SaveFlow: Story = {
  render: (args) => {
    const Flow = () => {
      const [value, setValue] = useState('185 km²');
      const [before, setBefore] = useState<string | null>(null);
      return (
        <InlineEdit
          {...args}
          value={value}
          onSave={(next) => {
            if (next !== value) setBefore(value);
            setValue(next);
          }}
          tag={before === null ? <Tag variant="dashed">Prefilled</Tag> : <Tag>Edited by you</Tag>}
          saved={before === null ? undefined : 'Saved'}
          description={before === null ? undefined : `Updated by you · was ${before}`}
        />
      );
    };
    return <Flow />;
  },
};

/** Not in Figma. */
export const Disabled: Story = { args: { disabled: true } };

/** Not in Figma. Every state on a dark panel. */
export const OnInverse: Story = {
  args: {
    on: 'inverse',
    tag: (
      <Tag variant="dashed" on="inverse">
        Prefilled
      </Tag>
    ),
  },
  render: (args) => (
    <div style={inverse}>
      <InlineEdit {...args} suffix="2026 estimate" />
      <InlineEdit {...args} defaultValue="" />
      <InlineEdit {...args} defaultEditing />
      <InlineEdit
        {...args}
        saved="Saved"
        tag={<Tag on="inverse">Edited by you</Tag>}
        description="Updated by you, 17 May 2027 · was 185 km²"
      />
      <InlineEdit {...args} readOnly />
      <InlineEdit {...args} disabled />
    </div>
  ),
};

/** The confirmation badge takes the accent of the tool it sits in. */
export const AcrossTools: Story = {
  args: { saved: 'Saved', tag: <Tag>Edited by you</Tag> },
  render: (args) => (
    <div style={{ ...stack, alignItems: 'stretch' }}>
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool}>
          <InlineEdit {...args} label={toolNames[tool]} />
        </div>
      ))}
    </div>
  ),
};
