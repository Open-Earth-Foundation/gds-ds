import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Dialog } from '../Dialog/Dialog';
import { ConvertTrigger } from './ConvertTrigger';

const meta = {
  title: 'Data/Convert trigger',
  component: ConvertTrigger,
  args: { 'aria-label': 'Convert the unit' },
} satisfies Meta<typeof ConvertTrigger>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Figma State=Default. Move the pointer over it for State=Hover. */
export const Default: Story = {};

/** Locked: the value it belongs to cannot be changed right now. Not in Figma. */
export const Disabled: Story = { args: { disabled: true } };

/** Where it goes: in front of a figure, where it opens the dialog that converts the unit. */
export const OpensADialog: Story = {
  render: (args) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--gds-space-gap-xs)',
        font: 'var(--gds-type-body-m)',
      }}
    >
      <Dialog.Root>
        <Dialog.Trigger render={<ConvertTrigger {...args} />} />
        <Dialog.Popup
          size="dialog-sm"
          title="Convert unit"
          description="Enter the amount in the unit you have. We convert it to TJ."
          footer={
            <>
              <Dialog.Close render={<Button size="sm" />}>Use this value</Dialog.Close>
              <Dialog.Close render={<Button variant="secondary" size="sm" />}>Cancel</Dialog.Close>
            </>
          }
        />
      </Dialog.Root>
      <span>407,6 TJ</span>
    </div>
  ),
};
