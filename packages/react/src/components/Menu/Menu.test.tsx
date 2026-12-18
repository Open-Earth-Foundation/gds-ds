import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Menu } from './Menu';
import type { MenuPopupProps } from './Menu';
import { Icon } from '../Icon/Icon';
import styles from './Menu.module.css';

function Download({
  onPdf,
  defaultOpen,
  ...popup
}: Partial<MenuPopupProps> & { onPdf?: () => void; defaultOpen?: boolean }) {
  return (
    <Menu.Root defaultOpen={defaultOpen}>
      <Menu.Trigger>Download</Menu.Trigger>
      <Menu.Popup {...popup}>
        <Menu.Item description="3 pages to print or share">Summary for decision makers</Menu.Item>
        <Menu.Item onClick={onPdf}>This page as PDF</Menu.Item>
        <Menu.Item disabled>Figures as CSV</Menu.Item>
      </Menu.Popup>
    </Menu.Root>
  );
}

/** Opens the menu from the keyboard. In jsdom a pointer press does not open a Base UI menu. */
async function open() {
  const trigger = screen.getByRole('button', { name: 'Download' });
  trigger.focus();
  await userEvent.keyboard('{Enter}');
  return { trigger, menu: await screen.findByRole('menu') };
}

describe('Menu', () => {
  it('opens from the trigger, marks it, and lists the commands', async () => {
    render(<Download />);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    const { trigger, menu } = await open();
    expect(menu).toHaveClass(styles.root!);
    expect(menu).toHaveAttribute('data-open');
    expect(trigger).toHaveAttribute('data-popup-open');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(within(menu).getAllByRole('menuitem')).toHaveLength(3);
  });

  it('is a regular menu on the default layer, under the start of the trigger, unless told otherwise', () => {
    const { unmount } = render(<Download defaultOpen />);
    const menu = screen.getByRole('menu');
    expect(menu).toHaveAttribute('data-on', 'default');
    expect(menu).toHaveAttribute('data-size', 'regular');
    expect(menu).toHaveAttribute('data-side', 'bottom');
    expect(menu).toHaveAttribute('data-align', 'start');
    expect(menu.parentElement).toHaveClass(styles.positioner!);
    unmount();
    render(<Download defaultOpen on="inverse" size="compact" align="end" className="mine" />);
    const other = screen.getByRole('menu');
    expect(other).toHaveAttribute('data-on', 'inverse');
    expect(other).toHaveAttribute('data-size', 'compact');
    expect(other).toHaveAttribute('data-align', 'end');
    expect(other).toHaveClass(styles.root!, 'mine');
  });

  it('runs the command and closes', async () => {
    const onPdf = vi.fn();
    render(<Download onPdf={onPdf} />);
    await open();
    await userEvent.click(screen.getByRole('menuitem', { name: 'This page as PDF' }));
    expect(onPdf).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('moves through the rows with the arrow keys and runs one with Enter', async () => {
    const onPdf = vi.fn();
    render(<Download onPdf={onPdf} />);
    await open();
    const first = screen.getByRole('menuitem', { name: /Summary for decision makers/ });
    await waitFor(() => expect(first).toHaveAttribute('data-highlighted'));
    expect(first).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    const second = screen.getByRole('menuitem', { name: 'This page as PDF' });
    expect(second).toHaveAttribute('data-highlighted');
    expect(first).not.toHaveAttribute('data-highlighted');
    await userEvent.keyboard('{Enter}');
    expect(onPdf).toHaveBeenCalledTimes(1);
  });

  it('closes on Escape and gives focus back to the trigger', async () => {
    render(<Download />);
    const { trigger } = await open();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('marks a disabled row and does not run it', async () => {
    const onClick = vi.fn();
    render(
      <Menu.Root defaultOpen>
        <Menu.Popup>
          <Menu.Item disabled onClick={onClick}>
            Figures as CSV
          </Menu.Item>
        </Menu.Popup>
      </Menu.Root>,
    );
    const item = screen.getByRole('menuitem', { name: 'Figures as CSV' });
    expect(item).toHaveAttribute('data-disabled');
    expect(item).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(item);
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe('Menu.Item', () => {
  it('shows the label alone when nothing else is given', () => {
    render(
      <Menu.Root defaultOpen>
        <Menu.Popup>
          <Menu.Item>This page as PDF</Menu.Item>
        </Menu.Popup>
      </Menu.Root>,
    );
    const item = screen.getByRole('menuitem', { name: 'This page as PDF' });
    expect(item).toHaveClass(styles.item!);
    expect(screen.getByText('This page as PDF')).toHaveClass(styles.label!);
    expect(item.querySelector(`.${styles.icon}`)).toBeNull();
    expect(item.querySelector(`.${styles.description}`)).toBeNull();
    expect(item.querySelector(`.${styles.meta}`)).toBeNull();
    expect(item.querySelector(`.${styles.check}`)).toBeNull();
  });

  it('shows the icon, the second line and the meta when they are given', () => {
    render(
      <Menu.Root defaultOpen>
        <Menu.Popup>
          <Menu.Item icon={<Icon name="file" />} description="2 files" meta="4 MB">
            Open the evidence
          </Menu.Item>
        </Menu.Popup>
      </Menu.Root>,
    );
    const item = screen.getByRole('menuitem');
    expect(screen.getByText('2 files')).toHaveClass(styles.description!);
    expect(screen.getByText('4 MB')).toHaveClass(styles.meta!);
    const icon = item.querySelector(`.${styles.icon}`)!;
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(icon.querySelector('[data-name="file"]')).not.toBeNull();
    // The icon comes first, the meta last.
    expect(item.firstElementChild).toBe(icon);
    expect(item.lastElementChild).toBe(screen.getByText('4 MB'));
  });
});

describe('Menu.RadioItem and Menu.CheckboxItem', () => {
  it('checks one radio row at a time and shows the check on it', async () => {
    const onValueChange = vi.fn();
    render(
      <Menu.Root defaultOpen>
        <Menu.Popup>
          <Menu.RadioGroup defaultValue="emissions" onValueChange={onValueChange}>
            <Menu.RadioItem value="emissions">Emissions</Menu.RadioItem>
            <Menu.RadioItem value="sector" closeOnClick={false}>
              Sector
            </Menu.RadioItem>
          </Menu.RadioGroup>
        </Menu.Popup>
      </Menu.Root>,
    );
    const emissions = screen.getByRole('menuitemradio', { name: 'Emissions' });
    const sector = screen.getByRole('menuitemradio', { name: 'Sector' });
    expect(emissions).toHaveAttribute('aria-checked', 'true');
    expect(emissions).toHaveAttribute('data-checked');
    expect(emissions.querySelector(`.${styles.check} [data-name="check"]`)).not.toBeNull();
    expect(sector).toHaveAttribute('data-unchecked');
    expect(sector.querySelector(`.${styles.check}`)).toBeNull();
    await userEvent.click(sector);
    expect(onValueChange.mock.calls[0]![0]).toBe('sector');
    expect(sector).toHaveAttribute('data-checked');
    expect(emissions).toHaveAttribute('data-unchecked');
    expect(emissions.querySelector(`.${styles.check}`)).toBeNull();
  });

  it('turns a checkbox row on and off and keeps the menu open', async () => {
    render(
      <Menu.Root defaultOpen>
        <Menu.Popup>
          <Menu.CheckboxItem meta="12">Data quality</Menu.CheckboxItem>
        </Menu.Popup>
      </Menu.Root>,
    );
    const item = screen.getByRole('menuitemcheckbox', { name: /Data quality/ });
    expect(item).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(item);
    expect(item).toHaveAttribute('aria-checked', 'true');
    expect(item).toHaveAttribute('data-checked');
    // The check is the last thing in the row, after the meta.
    expect(item.lastElementChild).toHaveClass(styles.check!);
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });
});

describe('Menu.SectionLabel', () => {
  it('names its group', () => {
    render(
      <Menu.Root defaultOpen>
        <Menu.Popup size="compact">
          <Menu.Group>
            <Menu.SectionLabel>Used in this inventory</Menu.SectionLabel>
            <Menu.Item>Natural gas</Menu.Item>
          </Menu.Group>
        </Menu.Popup>
      </Menu.Root>,
    );
    const group = screen.getByRole('group', { name: 'Used in this inventory' });
    expect(within(group).getByRole('menuitem', { name: 'Natural gas' })).toBeInTheDocument();
    expect(screen.getByText('Used in this inventory')).toHaveClass(styles.sectionLabel!);
  });
});
