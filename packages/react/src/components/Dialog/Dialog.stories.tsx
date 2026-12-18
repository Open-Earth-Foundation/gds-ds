import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { Dialog } from './Dialog';
import { Button } from '../Button/Button';

const meta = {
  title: 'Core/Dialog',
  component: Dialog.Root,
  render: () => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="destructive" />}>Delete inventory</Dialog.Trigger>
      <Dialog.Popup
        title="Delete the 2024 inventory?"
        description="This removes 43 entries and their evidence. It cannot be undone."
        footer={
          <>
            <Dialog.Close render={<Button variant="secondary" />}>Keep it</Dialog.Close>
            <Dialog.Close render={<Button variant="destructive" />}>Delete</Dialog.Close>
          </>
        }
      />
    </Dialog.Root>
  ),
} satisfies Meta<typeof Dialog.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const row = {
  display: 'flex',
  gap: 'var(--gds-space-gap-sm)',
  flexWrap: 'wrap',
  alignItems: 'center',
} as const;
const stack = { display: 'grid', gap: 'var(--gds-space-gap-lg)' } as const;
const band = { maxWidth: 'var(--gds-size-modal-lg)' } as const;
const text = {
  margin: 0,
  font: 'var(--gds-type-body-m)',
} as const;

/** A modal that asks one question. The default size, `modal-sm`. */
export const Confirm: Story = {};

/** The four widths. The two small ones have tighter padding, a label for a title and a small close mark. */
export const Sizes: Story = {
  render: () => (
    <div style={row}>
      {(['modal-sm', 'modal-lg', 'dialog-sm', 'dialog-md'] as const).map((size) => (
        <Dialog.Root key={size}>
          <Dialog.Trigger render={<Button variant="secondary" />}>{size}</Dialog.Trigger>
          <Dialog.Popup
            size={size}
            title="Rename the inventory"
            description="The name shows in reports and in the list of inventories."
            footer={
              <>
                <Dialog.Close render={<Button size="sm" />}>Save</Dialog.Close>
                <Dialog.Close render={<Button variant="secondary" size="sm" />}>
                  Cancel
                </Dialog.Close>
              </>
            }
          />
        </Dialog.Root>
      ))}
    </div>
  ),
};

/** A small dialog on the inverse layer, as the Figma Popover draws it. */
export const SmallOnInverse: Story = {
  render: () => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="secondary" />}>Convert</Dialog.Trigger>
      <Dialog.Popup
        size="dialog-md"
        on="inverse"
        title="Convert to TJ"
        description="Natural gas: 35,48 MJ per m³ (net calorific value) · SEAI 2025, Ireland"
        footer={
          <>
            <Dialog.Close render={<Button variant="action" size="sm" on="inverse" />}>
              Use 3.146,2 TJ
            </Dialog.Close>
            <Dialog.Close render={<Button variant="secondary" size="sm" on="inverse" />}>
              Cancel
            </Dialog.Close>
          </>
        }
      />
    </Dialog.Root>
  ),
};

/** A full dialog: the band on top carries the tool, the app, the context, the meta label and the close. */
export const WithHeader: Story = {
  render: () => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="secondary" />}>How to import</Dialog.Trigger>
      <Dialog.Popup
        size="modal-lg"
        title="Import an inventory"
        description="Bring last year's figures in as a draft, then check each sector."
        header={
          <Dialog.Header
            tool="knowledge"
            app="Knowledge"
            context="You’re looking at your drafts in the Inventory app"
            meta="HOW TO"
          />
        }
        footer={<Dialog.Close render={<Button />}>Got it</Dialog.Close>}
      >
        <p style={text}>
          Pick the inventory to import from. Nothing is saved until you press Save in the draft.
        </p>
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

/** The same full dialog on the inverse layer. Say the layer on the popup, the header and the controls. */
export const WithHeaderOnInverse: Story = {
  render: () => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="secondary" />}>How to import</Dialog.Trigger>
      <Dialog.Popup
        size="modal-lg"
        on="inverse"
        title="Import an inventory"
        description="Bring last year's figures in as a draft, then check each sector."
        header={
          <Dialog.Header
            on="inverse"
            tool="knowledge"
            app="Knowledge"
            context="You’re looking at your drafts in the Inventory app"
            meta="HOW TO"
          />
        }
        footer={<Dialog.Close render={<Button on="inverse" />}>Got it</Dialog.Close>}
      />
    </Dialog.Root>
  ),
};

/** `Dialog.Header` alone, at the width of a large modal. */
export const Header: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Dialog.Root>
      <div style={band}>
        <Dialog.Header
          tool="knowledge"
          app="Knowledge"
          context="You’re looking at your drafts in the Inventory app"
          meta="HOW TO"
        />
      </div>
    </Dialog.Root>
  ),
};

export const HeaderOnInverse: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Dialog.Root>
      <div style={band}>
        <Dialog.Header
          on="inverse"
          tool="knowledge"
          app="Knowledge"
          context="You’re looking at your drafts in the Inventory app"
          meta="HOW TO"
        />
      </div>
    </Dialog.Root>
  ),
};

/** Each part shows when it is given: no context, no meta, no tool, no close. */
export const HeaderParts: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Dialog.Root>
      <div style={{ ...stack, ...band }}>
        <Dialog.Header tool="knowledge" app="Knowledge" meta="HOW TO" />
        <Dialog.Header
          tool="knowledge"
          app="Knowledge"
          context="You’re looking at your drafts in the Inventory app"
        />
        <Dialog.Header app="Knowledge" context="No tool symbol" meta="HOW TO" />
        <Dialog.Header
          tool="knowledge"
          app="Knowledge"
          context="No close button: keep a Close in the dialog"
          meta="HOW TO"
          close={false}
        />
      </div>
    </Dialog.Root>
  ),
};

/** The band with the symbol of each tool. */
export const HeaderTools: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Dialog.Root>
      <div style={{ ...stack, ...band }}>
        {tools.map((tool) => (
          <Dialog.Header
            key={tool}
            tool={tool}
            app={toolNames[tool]}
            context="You’re looking at your drafts"
            meta="HOW TO"
          />
        ))}
      </div>
    </Dialog.Root>
  ),
};
