import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import type { On } from '../../on';
import { Menu } from './Menu';
import type { MenuSize } from './Menu';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';

type Args = { on?: On; size?: MenuSize };

/** The Figma Actions menu: three ways to take the page with you. */
function Download({ on, size, open }: Args & { open?: boolean }) {
  return (
    <Menu.Root defaultOpen={open}>
      <Menu.Trigger render={<Button variant="secondary" on={on} dropdown />}>Download</Menu.Trigger>
      <Menu.Popup on={on} size={size}>
        <Menu.Item description="3 pages to print or share">Summary for decision makers</Menu.Item>
        <Menu.Item description="as you see it">This page as PDF</Menu.Item>
        <Menu.Item description="the figures behind this page">Figures as CSV</Menu.Item>
      </Menu.Popup>
    </Menu.Root>
  );
}

const meta = {
  title: 'Core/Menu',
  component: Menu.Popup,
  argTypes: {
    on: { control: 'inline-radio', options: ['default', 'inverse'] },
    size: { control: 'inline-radio', options: ['regular', 'compact'] },
  },
  render: (args) => <Download on={args.on} size={args.size} />,
} satisfies Meta<typeof Menu.Popup>;
export default meta;
type Story = StoryObj<typeof meta>;

// An open menu is in a portal, so each story leaves room under the trigger for it.
const room: CSSProperties = {
  minWidth: 'var(--gds-size-modal-sm)',
  minHeight: 'calc(var(--gds-size-dialog-sm) * 1.25)',
};
const inverse: CSSProperties = {
  ...room,
  padding: 'var(--gds-space-inset-lg)',
  background: 'var(--gds-color-surface-inverse-base)',
};
const Room = ({ children, style = room }: { children: ReactNode; style?: CSSProperties }) => (
  <div style={style}>{children}</div>
);

/** A menu of actions. Click the button, or focus it and press Enter, Space or the down arrow. */
export const Default: Story = {};

/** Open, as Figma draws it: regular rows, each with a second line. */
export const Actions: Story = {
  render: (args) => (
    <Room>
      <Download on={args.on} size={args.size} open />
    </Room>
  ),
};

/** The same menu on the inverse layer. The popup, like the trigger, is told its layer. */
export const OnInverse: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <Room style={inverse}>
      <Download on={args.on} size={args.size} open />
    </Room>
  ),
};

/** A row can have an icon before the label, a second line and a short meta at the end. One row is disabled. */
export const ItemParts: Story = {
  render: (args) => (
    <Room>
      <Menu.Root defaultOpen>
        <Menu.Trigger render={<Button variant="secondary" dropdown />}>Row actions</Menu.Trigger>
        <Menu.Popup on={args.on} size={args.size}>
          <Menu.Item icon={<Icon name="edit" />}>Edit the entry</Menu.Item>
          <Menu.Item icon={<Icon name="convert" />} meta="TJ">
            Convert the unit
          </Menu.Item>
          <Menu.Item icon={<Icon name="file" />} description="2 files" meta="4 MB">
            Open the evidence
          </Menu.Item>
          <Menu.Item icon={<Icon name="close" />} description="Locked by the reviewer" disabled>
            Remove the entry
          </Menu.Item>
        </Menu.Popup>
      </Menu.Root>
    </Room>
  ),
};

/** One choice out of a few: radio rows. The one that is on has the selected ground and a check. */
export const Selected: Story = {
  render: (args) => (
    <Room>
      <Menu.Root defaultOpen>
        <Menu.Trigger render={<Button variant="secondary" dropdown />}>Sort by</Menu.Trigger>
        <Menu.Popup on={args.on} size={args.size}>
          <Menu.RadioGroup defaultValue="emissions">
            <Menu.RadioItem value="emissions">Emissions, highest first</Menu.RadioItem>
            <Menu.RadioItem value="sector">Sector</Menu.RadioItem>
            <Menu.RadioItem value="updated">Last updated</Menu.RadioItem>
            <Menu.RadioItem value="quality" disabled>
              Data quality
            </Menu.RadioItem>
          </Menu.RadioGroup>
        </Menu.Popup>
      </Menu.Root>
    </Room>
  ),
};

/** Settings that are on or off: checkbox rows. The menu stays open while they are set. */
export const Checkboxes: Story = {
  render: (args) => (
    <Room>
      <Menu.Root defaultOpen>
        <Menu.Trigger render={<Button variant="secondary" dropdown />}>Columns</Menu.Trigger>
        <Menu.Popup on={args.on} size={args.size}>
          <Menu.CheckboxItem defaultChecked>Activity data</Menu.CheckboxItem>
          <Menu.CheckboxItem defaultChecked>Emission factor</Menu.CheckboxItem>
          <Menu.CheckboxItem>Data quality</Menu.CheckboxItem>
        </Menu.Popup>
      </Menu.Root>
    </Room>
  ),
};

function Fuels({ on }: { on?: On }) {
  return (
    <Menu.Root defaultOpen>
      <Menu.Trigger render={<Button variant="secondary" on={on} dropdown />}>Fuel</Menu.Trigger>
      <Menu.Popup on={on} size="compact">
        <Menu.RadioGroup defaultValue="gas">
          <Menu.Group>
            <Menu.SectionLabel>Used in this inventory</Menu.SectionLabel>
            <Menu.RadioItem value="gas" meta="56,1 per TJ">
              Natural gas
            </Menu.RadioItem>
            <Menu.RadioItem value="diesel" meta="74,1 per TJ">
              Diesel
            </Menu.RadioItem>
          </Menu.Group>
          <Menu.Group>
            <Menu.SectionLabel>Other fuels</Menu.SectionLabel>
            <Menu.RadioItem value="lpg" meta="63,1 per TJ">
              LPG
            </Menu.RadioItem>
            <Menu.RadioItem value="peat" meta="106 per TJ" disabled>
              Peat
            </Menu.RadioItem>
          </Menu.Group>
        </Menu.RadioGroup>
      </Menu.Popup>
    </Menu.Root>
  );
}

/**
 * Compact rows with section labels and meta, as the Figma Listbox type. A field that picks a value
 * is a `Select`; this size is here for a menu that needs the tighter rows.
 */
export const Compact: Story = {
  render: (args) => (
    <Room>
      <Fuels on={args.on} />
    </Room>
  ),
};

/** Compact rows on the inverse layer. */
export const CompactOnInverse: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <Room style={inverse}>
      <Fuels on={args.on} />
    </Room>
  ),
};
