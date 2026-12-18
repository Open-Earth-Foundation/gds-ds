import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Dialog } from './Dialog';
import { Button } from '../Button/Button';
import styles from './Dialog.module.css';

describe('Dialog', () => {
  it('opens from the trigger, labels itself, and closes from the footer', async () => {
    render(
      <Dialog.Root>
        <Dialog.Trigger render={<Button variant="destructive" />}>Delete inventory</Dialog.Trigger>
        <Dialog.Popup
          title="Delete 2024 inventory?"
          description="This removes 43 entries. It cannot be undone."
          footer={<Dialog.Close render={<Button variant="secondary" />}>Keep it</Dialog.Close>}
        />
      </Dialog.Root>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Delete inventory' }));
    const dialog = screen.getByRole('dialog', { name: 'Delete 2024 inventory?' });
    expect(dialog).toHaveAccessibleDescription('This removes 43 entries. It cannot be undone.');
    await userEvent.click(screen.getByRole('button', { name: 'Keep it' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('is a small modal on the default layer unless told otherwise', () => {
    const { rerender } = render(
      <Dialog.Root defaultOpen>
        <Dialog.Popup title="Rename the inventory" />
      </Dialog.Root>,
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveClass(styles.root!);
    expect(dialog).toHaveAttribute('data-size', 'modal-sm');
    expect(dialog).toHaveAttribute('data-on', 'default');
    rerender(
      <Dialog.Root defaultOpen>
        <Dialog.Popup title="Rename the inventory" size="dialog-md" on="inverse" />
      </Dialog.Root>,
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('data-size', 'dialog-md');
    expect(screen.getByRole('dialog')).toHaveAttribute('data-on', 'inverse');
  });

  it('closes from the corner button, which has a name that can be set', async () => {
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Popup title="Rename the inventory" closeLabel="Cerrar" />
      </Dialog.Root>,
    );
    const close = screen.getByRole('button', { name: 'Cerrar' });
    expect(close).toHaveAttribute('data-on', 'default');
    expect(close).not.toHaveAttribute('data-compact');
    await userEvent.click(close);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('uses the small close mark in a small dialog', () => {
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Popup title="Convert to TJ" size="dialog-sm" />
      </Dialog.Root>,
    );
    expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('data-compact');
  });

  it('has no corner button with hideClose', () => {
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Popup title="Rename the inventory" hideClose />
      </Dialog.Root>,
    );
    expect(within(screen.getByRole('dialog')).queryByRole('button')).not.toBeInTheDocument();
  });

  it('closes on Escape and gives focus back to the trigger', async () => {
    render(
      <Dialog.Root>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Popup title="Rename the inventory" />
      </Dialog.Root>,
    );
    const trigger = screen.getByRole('button', { name: 'Open' });
    await userEvent.click(trigger);
    const dialog = screen.getByRole('dialog');
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});

describe('Dialog.Header', () => {
  const open = (header: React.ReactNode) =>
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Popup title="How to import an inventory" size="modal-lg" header={header} />
      </Dialog.Root>,
    );

  it('shows the app, the context and the meta label, and the tool symbol when a tool is given', () => {
    open(
      <Dialog.Header
        tool="knowledge"
        app="Knowledge"
        context="You are looking at your drafts in the Inventory app"
        meta="HOW TO"
      />,
    );
    const band = screen.getByText('Knowledge').closest(`.${styles.band}`)!;
    expect(band).toHaveAttribute('data-on', 'default');
    expect(screen.getByText('Knowledge')).toHaveClass(styles.app!);
    expect(screen.getByText('You are looking at your drafts in the Inventory app')).toHaveClass(
      styles.context!,
    );
    expect(screen.getByText('HOW TO')).toHaveClass(styles.meta!);
    const symbol = band.querySelector('[data-tool]')!;
    expect(symbol).toHaveAttribute('data-tool', 'knowledge');
    expect(symbol).toHaveAttribute('data-tone', 'dark');
    expect(symbol).toHaveAttribute('aria-hidden', 'true');
  });

  it('leaves out the parts that are not given', () => {
    open(<Dialog.Header app="Knowledge" />);
    const band = screen.getByText('Knowledge').closest(`.${styles.band}`)!;
    expect(band.querySelector(`.${styles.context}`)).toBeNull();
    expect(band.querySelector(`.${styles.meta}`)).toBeNull();
    expect(band.querySelector('[data-tool]')).toBeNull();
  });

  it('carries the only close button, with a name that can be set, and closes the dialog', async () => {
    open(<Dialog.Header app="Knowledge" closeLabel="Close the guide" />);
    const buttons = within(screen.getByRole('dialog')).getAllByRole('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0]).toHaveAccessibleName('Close the guide');
    await userEvent.click(buttons[0]!);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('names the close button "Close" by default', () => {
    open(<Dialog.Header app="Knowledge" />);
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });

  it('has no close button with close={false}', () => {
    open(<Dialog.Header app="Knowledge" close={false} />);
    expect(within(screen.getByRole('dialog')).queryByRole('button')).not.toBeInTheDocument();
  });

  it('on the inverse layer marks the band and the button and uses the light symbol', () => {
    open(<Dialog.Header tool="knowledge" app="Knowledge" on="inverse" />);
    const band = screen.getByText('Knowledge').closest(`.${styles.band}`)!;
    expect(band).toHaveAttribute('data-on', 'inverse');
    expect(band.querySelector('[data-tool]')).toHaveAttribute('data-tone', 'light');
    expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('data-on', 'inverse');
  });
});
