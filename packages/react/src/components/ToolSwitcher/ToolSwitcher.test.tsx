import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { ToolSwitcher } from './ToolSwitcher';
import styles from './ToolSwitcher.module.css';

/** Opens the list from the keyboard. In jsdom a pointer press does not open a Base UI menu. */
async function open() {
  screen.getByRole('button').focus();
  await userEvent.keyboard('{Enter}');
  return screen.findByRole('menu');
}

describe('ToolSwitcher', () => {
  it('is a menu button named after what it does and the current tool', () => {
    render(<ToolSwitcher tool="report" />);
    const trigger = screen.getByRole('button', { name: 'Switch tool: Report' });
    expect(trigger).toHaveClass(styles.root!);
    expect(trigger).toHaveTextContent('Report');
    expect(trigger).toHaveAttribute('data-tool', 'report');
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).not.toHaveAttribute('data-popup-open');
  });

  it('takes another label and keeps the tool name in it', () => {
    render(<ToolSwitcher tool="plan" aria-label="Change tool" />);
    expect(screen.getByRole('button', { name: 'Change tool: Plan' })).toBeInTheDocument();
  });

  it('opens a list of the seven tools and marks the current one', async () => {
    render(<ToolSwitcher tool="report" />);
    const trigger = screen.getByRole('button', { name: 'Switch tool: Report' });
    await open();
    expect(trigger).toHaveAttribute('data-popup-open');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menu', { name: 'Switch tool' })).toHaveClass(styles.menu!);
    const items = screen.getAllByRole('menuitem');
    expect(items.map((item) => item.textContent)).toEqual(tools.map((tool) => toolNames[tool]));
    const current = screen.getByRole('menuitem', { name: 'Report' });
    expect(current).toHaveClass(styles.item!);
    expect(current).toHaveAttribute('data-current');
    expect(current).toHaveAttribute('aria-current', 'true');
    const other = screen.getByRole('menuitem', { name: 'Plan' });
    expect(other).not.toHaveAttribute('data-current');
    expect(other).not.toHaveAttribute('aria-current');
  });

  it('calls onToolChange with the tool picked and closes', async () => {
    const onToolChange = vi.fn();
    render(<ToolSwitcher tool="report" onToolChange={onToolChange} />);
    await open();
    await userEvent.click(screen.getByRole('menuitem', { name: 'Inventory' }));
    expect(onToolChange).toHaveBeenCalledExactlyOnceWith('inventory');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('does not call onToolChange for the current tool', async () => {
    const onToolChange = vi.fn();
    render(<ToolSwitcher tool="report" onToolChange={onToolChange} />);
    await open();
    await userEvent.click(screen.getByRole('menuitem', { name: 'Report' }));
    expect(onToolChange).not.toHaveBeenCalled();
  });

  it('works from the keyboard: opens, moves with the arrows, picks with Enter, closes with Escape', async () => {
    const onToolChange = vi.fn();
    render(<ToolSwitcher tool="digital-service" onToolChange={onToolChange} />);
    const trigger = screen.getByRole('button', { name: 'Switch tool: Digital Service' });
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: 'Digital Service' })).toHaveFocus(),
    );
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Report' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onToolChange).toHaveBeenCalledExactlyOnceWith('report');

    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(screen.getByRole('menu')).toBeInTheDocument());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('renders an item with href as a link and marks the current page', async () => {
    const onToolChange = vi.fn();
    render(
      <ToolSwitcher
        tool="plan"
        onToolChange={onToolChange}
        tools={[
          { tool: 'report', href: '/report' },
          { tool: 'plan', label: 'Climate plan', href: '/plan' },
          { tool: 'monitor' },
        ]}
      />,
    );
    expect(screen.getByRole('button', { name: 'Switch tool: Climate plan' })).toBeInTheDocument();
    await open();
    const items = screen.getAllByRole('menuitem');
    expect(items).toHaveLength(3);
    expect(items[0]).toHaveAttribute('href', '/report');
    expect(items[0]!.tagName).toBe('A');
    expect(items[1]).toHaveAttribute('href', '/plan');
    expect(items[1]).toHaveAttribute('aria-current', 'page');
    expect(items[1]).toHaveAttribute('data-current');
    expect(items[2]).not.toHaveAttribute('href');
  });

  it('can be open at first and reports open changes', async () => {
    const onOpenChange = vi.fn();
    render(<ToolSwitcher tool="report" defaultOpen onOpenChange={onOpenChange} />);
    expect(screen.getByRole('menu')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalled();
    expect(onOpenChange.mock.calls[0]![0]).toBe(false);
  });

  it('does not open when disabled', async () => {
    render(<ToolSwitcher tool="report" disabled />);
    const trigger = screen.getByRole('button', { name: 'Switch tool: Report' });
    expect(trigger).toBeDisabled();
    await userEvent.click(trigger);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
});

describe('ToolSwitcher compact', () => {
  it('shows the icon only and keeps its name', () => {
    render(<ToolSwitcher tool="inventory" compact />);
    const button = screen.getByRole('button', { name: 'Switch tool: Inventory' });
    expect(button).toHaveAttribute('data-compact');
    expect(button).not.toHaveTextContent('Inventory');
  });
});
