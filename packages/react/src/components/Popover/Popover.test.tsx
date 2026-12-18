import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Popover } from './Popover';
import { Button } from '../Button/Button';
import styles from './Popover.module.css';

describe('Popover', () => {
  it('opens from the trigger, labels itself with the title, and closes from an action', async () => {
    render(
      <Popover.Root>
        <Popover.Trigger render={<Button variant="secondary" />}>Convert</Popover.Trigger>
        <Popover.Popup
          title="Convert to TJ"
          footnote="SEAI 2025, Ireland"
          actions={<Popover.Close render={<Button size="sm" />}>Confirm</Popover.Close>}
        >
          88.675.000 m³ is 3.146,2 TJ.
        </Popover.Popup>
      </Popover.Root>,
    );
    const trigger = screen.getByRole('button', { name: 'Convert' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(trigger);
    const popup = await screen.findByRole('dialog', { name: 'Convert to TJ' });
    expect(popup).toHaveClass(styles.root!);
    expect(popup).toHaveAttribute('data-open');
    expect(trigger).toHaveAttribute('data-popup-open');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('heading', { name: 'Convert to TJ' })).toHaveClass(styles.title!);
    expect(screen.getByText('88.675.000 m³ is 3.146,2 TJ.')).toHaveClass(styles.body!);
    expect(screen.getByText('SEAI 2025, Ireland')).toHaveClass(styles.footnote!);
    const confirm = screen.getByRole('button', { name: 'Confirm' });
    expect(confirm.parentElement).toHaveClass(styles.actions!);
    await userEvent.click(confirm);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('is small, on the default layer, under the start of the trigger, unless told otherwise', () => {
    const { unmount } = render(
      <Popover.Root defaultOpen>
        <Popover.Trigger>Open</Popover.Trigger>
        <Popover.Popup title="Title" />
      </Popover.Root>,
    );
    const popup = screen.getByRole('dialog');
    expect(popup).toHaveAttribute('data-size', 'sm');
    expect(popup).toHaveAttribute('data-on', 'default');
    expect(popup).toHaveAttribute('data-side', 'bottom');
    expect(popup).toHaveAttribute('data-align', 'start');
    expect(popup.parentElement).toHaveClass(styles.positioner!);
    unmount();
    render(
      <Popover.Root defaultOpen>
        <Popover.Trigger>Open</Popover.Trigger>
        <Popover.Popup title="Title" size="md" on="inverse" align="end" className="mine" />
      </Popover.Root>,
    );
    const other = screen.getByRole('dialog');
    expect(other).toHaveAttribute('data-size', 'md');
    expect(other).toHaveAttribute('data-on', 'inverse');
    expect(other).toHaveAttribute('data-align', 'end');
    expect(other).toHaveClass(styles.root!, 'mine');
  });

  it('shows only the parts that are given', () => {
    render(
      <Popover.Root defaultOpen>
        <Popover.Trigger>Open</Popover.Trigger>
        <Popover.Popup aria-label="Scope 2">Emissions from bought electricity.</Popover.Popup>
      </Popover.Root>,
    );
    const popup = screen.getByRole('dialog', { name: 'Scope 2' });
    expect(popup.querySelector(`.${styles.header}`)).toBeNull();
    expect(popup.querySelector(`.${styles.actions}`)).toBeNull();
    expect(popup.querySelector(`.${styles.footnote}`)).toBeNull();
    expect(within(popup).queryByRole('button')).not.toBeInTheDocument();
    expect(popup.children).toHaveLength(1);
  });

  it('has no close mark unless asked, and the mark has a name that can be set', async () => {
    const { unmount } = render(
      <Popover.Root defaultOpen>
        <Popover.Trigger>Open</Popover.Trigger>
        <Popover.Popup title="Emission factor" close />
      </Popover.Root>,
    );
    const close = screen.getByRole('button', { name: 'Close' });
    expect(close).toHaveClass(styles.close!);
    expect(close.querySelector('[data-name="close"]')).toHaveAttribute('aria-hidden', 'true');
    await userEvent.click(close);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    unmount();
    render(
      <Popover.Root defaultOpen>
        <Popover.Trigger>Open</Popover.Trigger>
        <Popover.Popup close closeLabel="Cerrar" aria-label="Factor de emisión" />
      </Popover.Root>,
    );
    expect(screen.getByRole('button', { name: 'Cerrar' })).toBeInTheDocument();
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it('opens from the keyboard, closes on Escape and gives focus back to the trigger', async () => {
    render(
      <Popover.Root>
        <Popover.Trigger>Open</Popover.Trigger>
        <Popover.Popup title="Emission factor" close />
      </Popover.Root>,
    );
    const trigger = screen.getByRole('button', { name: 'Open' });
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    const popup = await screen.findByRole('dialog');
    await waitFor(() => expect(popup).toContainElement(document.activeElement as HTMLElement));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });
});
