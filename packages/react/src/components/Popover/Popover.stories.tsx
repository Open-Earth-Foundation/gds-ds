import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import type { On } from '../../on';
import { Popover } from './Popover';
import type { PopoverPopupProps } from './Popover';
import { Button } from '../Button/Button';
import { TextField } from '../TextField/TextField';

type Args = Pick<PopoverPopupProps, 'on' | 'size' | 'title' | 'footnote' | 'close'>;

/** The Figma Popover with every part on: title, body, two actions and a footnote. */
function Example({ on, open, ...popup }: Args & { open?: boolean }) {
  const inverse = on === 'inverse';
  return (
    <Popover.Root defaultOpen={open}>
      <Popover.Trigger render={<Button variant="secondary" on={on} />}>Open</Popover.Trigger>
      <Popover.Popup
        on={on}
        actions={
          <>
            <Popover.Close render={<Button size="sm" variant={inverse ? 'action' : 'primary'} />}>
              Confirm
            </Popover.Close>
            <Popover.Close render={<Button size="sm" variant="secondary" on={on} />}>
              Cancel
            </Popover.Close>
          </>
        }
        {...popup}
      >
        Popover content. Put your own component here.
      </Popover.Popup>
    </Popover.Root>
  );
}

const meta = {
  title: 'Core/Popover',
  component: Popover.Popup,
  args: { title: 'Title', footnote: 'Footnote', size: 'sm', on: 'default', close: false },
  argTypes: {
    on: { control: 'inline-radio', options: ['default', 'inverse'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    close: { control: 'boolean' },
  },
  render: (args) => <Example {...(args as Args)} />,
} satisfies Meta<typeof Popover.Popup>;
export default meta;
type Story = StoryObj<typeof meta>;

// An open popover is in a portal, so each story leaves room under the trigger for it.
const room: CSSProperties = {
  minWidth: 'var(--gds-size-modal-sm)',
  minHeight: 'calc(var(--gds-size-dialog-sm) * 1.25)',
};
const inverse: CSSProperties = {
  ...room,
  padding: 'var(--gds-space-inset-lg)',
  background: 'var(--gds-color-surface-inverse-base)',
};
const row: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--gds-space-gap-sm)',
};
const Room = ({ children, style = room }: { children: ReactNode; style?: CSSProperties }) => (
  <div style={style}>{children}</div>
);

/** Click the button. Escape, a click outside or either action closes it. */
export const Default: Story = {};

/** Open, as Figma draws it at Size sm: 320 wide. */
export const Small: Story = {
  render: (args) => (
    <Room>
      <Example {...(args as Args)} open />
    </Room>
  ),
};

/** Size md: 400 wide. */
export const Medium: Story = {
  args: { size: 'md' },
  render: (args) => (
    <Room>
      <Example {...(args as Args)} open />
    </Room>
  ),
};

/** On the inverse layer the surface has no outline. The popup and the buttons are told their layer. */
export const OnInverse: Story = {
  args: { on: 'inverse', size: 'md' },
  render: (args) => (
    <Room style={inverse}>
      <Example {...(args as Args)} open />
    </Room>
  ),
};

/** The close mark is for a popover with no Cancel. Here it is the only way out next to Escape. */
export const WithClose: Story = {
  args: { close: true },
  render: (args) => (
    <Room>
      <Popover.Root defaultOpen>
        <Popover.Trigger render={<Button variant="secondary" />}>Emission factor</Popover.Trigger>
        <Popover.Popup
          on={args.on}
          size={args.size}
          close={args.close}
          title="Emission factor"
          footnote="SEAI 2025, Ireland"
        >
          Natural gas: 56,1 t CO₂ per TJ, net calorific value.
        </Popover.Popup>
      </Popover.Root>
    </Room>
  ),
};

/** Only a body. With no title the popup needs an `aria-label`. */
export const BodyOnly: Story = {
  render: (args) => (
    <Room>
      <Popover.Root defaultOpen>
        <Popover.Trigger render={<Button variant="secondary" />}>What is scope 2?</Popover.Trigger>
        <Popover.Popup on={args.on} size={args.size} aria-label="Scope 2">
          Emissions from the grid electricity, heat and steam the city buys.
        </Popover.Popup>
      </Popover.Root>
    </Room>
  ),
};

function Convert({ on }: { on?: On }) {
  return (
    <Popover.Root defaultOpen>
      <Popover.Trigger render={<Button variant="secondary" on={on} />}>Convert</Popover.Trigger>
      <Popover.Popup
        on={on}
        size="md"
        title="Convert to TJ"
        footnote="Natural gas: 35,48 MJ per m³ (net calorific value) · SEAI 2025, Ireland"
        actions={
          <>
            <Popover.Close
              render={<Button size="sm" variant={on === 'inverse' ? 'action' : 'primary'} />}
            >
              Use 3.146,2 TJ
            </Popover.Close>
            <Popover.Close render={<Button size="sm" variant="secondary" on={on} />}>
              Cancel
            </Popover.Close>
          </>
        }
      >
        <div style={row}>
          <TextField label="Amount" hideLabel defaultValue="88.675.000" suffix="m³" on={on} />
        </div>
      </Popover.Popup>
    </Popover.Root>
  );
}

/** A short task next to a control: a field in the body, as the Figma "Convert unit" content. */
export const WithAField: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <Room style={args.on === 'inverse' ? inverse : room}>
      <Convert on={args.on} />
    </Room>
  ),
};
