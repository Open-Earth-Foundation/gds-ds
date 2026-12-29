import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import { ToolSwitcher } from './ToolSwitcher';
import styles from './ToolSwitcher.module.css';

const items = [
  {
    tool: 'report' as const,
    description: 'Report your city’s progress',
    status: 'Draft · 2 of 6',
    href: '#report',
  },
  { tool: 'plan' as const, label: 'Climate plan', href: '#plan' },
  { tool: 'monitor' as const },
];

async function openPanel() {
  await userEvent.click(screen.getByRole('button', { name: /^Switch tool/ }));
  return screen.findByRole('dialog', { name: 'Your apps' });
}

describe('ToolSwitcher view="panel"', () => {
  it('is a button named after what it does and the current tool', () => {
    render(<ToolSwitcher view="panel" tool="report" />);
    const trigger = screen.getByRole('button', { name: 'Switch tool: Report' });
    expect(trigger).toHaveClass(styles.root!);
    expect(trigger).toHaveTextContent('Report');
    expect(trigger).toHaveAttribute('data-tool', 'report');
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).not.toHaveAttribute('data-popup-open');
  });

  it('takes another label and keeps the tool name in it', () => {
    render(<ToolSwitcher view="panel" tool="plan" aria-label="Change tool" />);
    expect(screen.getByRole('button', { name: 'Change tool: Plan' })).toBeInTheDocument();
  });

  it('opens a panel with a card for each tool and the home in a row of its own', async () => {
    render(<ToolSwitcher view="panel" tool="report" context="Digital Service · Riverton" />);
    const trigger = screen.getByRole('button', { name: 'Switch tool: Report' });
    const panel = await openPanel();
    expect(trigger).toHaveAttribute('data-popup-open');
    expect(panel).toHaveClass(styles.panel!);
    expect(panel).toHaveTextContent('Digital Service · Riverton');
    const apps = tools.filter((tool) => tool !== 'digital-service');
    const cards = within(screen.getByRole('list')).getAllByRole('button');
    expect(cards.map((card) => card.textContent)).toEqual(apps.map((tool) => toolNames[tool]));
    expect(screen.getByRole('button', { name: 'Digital Service' })).toHaveClass(styles.home!);
  });

  it('marks the tool you are in', async () => {
    render(<ToolSwitcher view="panel" tool="report" />);
    await openPanel();
    const current = screen.getByRole('button', { name: 'Report' });
    expect(current).toHaveAttribute('data-current');
    expect(current).toHaveAttribute('aria-current', 'true');
    const other = screen.getByRole('button', { name: 'Plan' });
    expect(other).not.toHaveAttribute('data-current');
    expect(other).not.toHaveAttribute('aria-current');
  });

  it('names a card after the tool and describes it with its status and description', async () => {
    render(<ToolSwitcher view="panel" tool="report" tools={items} />);
    await openPanel();
    const card = screen.getByRole('link', { name: 'Report' });
    expect(card).toHaveAccessibleDescription('Draft · 2 of 6 Report your city’s progress');
    expect(card).toHaveAttribute('href', '#report');
    expect(card).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Climate plan' })).not.toHaveAttribute(
      'aria-describedby',
    );
    expect(screen.getByRole('button', { name: 'Monitor' })).toBeInTheDocument();
  });

  it('gives each tile the ground of its own tool', async () => {
    render(<ToolSwitcher view="panel" tool="report" tools={items} />);
    const panel = await openPanel();
    const tiles = [...panel.querySelectorAll('[data-gds-tool]')];
    expect(tiles.map((tile) => tile.getAttribute('data-gds-tool'))).toEqual([
      'report',
      'plan',
      'monitor',
    ]);
  });

  it('leads home from the row under the cards, and has no row without a home', async () => {
    const { unmount } = render(
      <ToolSwitcher
        view="panel"
        tool="report"
        tools={items}
        home={{ label: 'Back to Riverton’s home', description: 'Your start page', href: '#home' }}
      />,
    );
    await openPanel();
    const home = screen.getByRole('link', { name: /Back to Riverton’s home/ });
    expect(home).toHaveAttribute('href', '#home');
    expect(home).toHaveTextContent('Your start page');
    unmount();
    render(<ToolSwitcher view="panel" tool="report" tools={items} />);
    const panel = await openPanel();
    expect(panel.querySelector(`.${styles.home!}`)).toBeNull();
  });

  it('calls onToolChange with the tool picked and closes', async () => {
    const onToolChange = vi.fn();
    render(<ToolSwitcher view="panel" tool="report" onToolChange={onToolChange} />);
    await openPanel();
    await userEvent.click(screen.getByRole('button', { name: 'Inventory' }));
    expect(onToolChange).toHaveBeenCalledExactlyOnceWith('inventory');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('does not call onToolChange for the current tool', async () => {
    const onToolChange = vi.fn();
    render(<ToolSwitcher view="panel" tool="report" onToolChange={onToolChange} />);
    await openPanel();
    await userEvent.click(screen.getByRole('button', { name: 'Report' }));
    expect(onToolChange).not.toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes when a link is followed, without calling onToolChange', async () => {
    const onToolChange = vi.fn();
    render(<ToolSwitcher view="panel" tool="report" tools={items} onToolChange={onToolChange} />);
    await openPanel();
    await userEvent.click(screen.getByRole('link', { name: 'Climate plan' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(onToolChange).not.toHaveBeenCalled();
  });

  it('works from the keyboard: opens, picks with Enter, closes with Escape, gives the focus back', async () => {
    const onToolChange = vi.fn();
    render(<ToolSwitcher view="panel" tool="digital-service" onToolChange={onToolChange} />);
    const trigger = screen.getByRole('button', { name: 'Switch tool: Digital Service' });
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus());
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Report' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onToolChange).toHaveBeenCalledExactlyOnceWith('report');
    await waitFor(() => expect(trigger).toHaveFocus());

    await userEvent.keyboard('{Enter}');
    await screen.findByRole('dialog');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('can be open at first and reports open changes', async () => {
    const onOpenChange = vi.fn();
    render(<ToolSwitcher view="panel" tool="report" defaultOpen onOpenChange={onOpenChange} />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalled();
    expect(onOpenChange.mock.calls[0]![0]).toBe(false);
  });

  it('takes its words from the application', async () => {
    render(
      <ToolSwitcher
        view="panel"
        tool="report"
        heading="Tus aplicaciones"
        closeLabel="Cerrar"
        defaultOpen
      />,
    );
    expect(screen.getByRole('dialog', { name: 'Tus aplicaciones' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cerrar' })).toBeInTheDocument();
  });

  it('does not open when disabled', async () => {
    render(<ToolSwitcher view="panel" tool="report" disabled />);
    const trigger = screen.getByRole('button', { name: 'Switch tool: Report' });
    expect(trigger).toBeDisabled();
    await userEvent.click(trigger);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('ToolSwitcher view="panel", compact', () => {
  it('shows the icon only and keeps its name', () => {
    render(<ToolSwitcher view="panel" tool="inventory" compact />);
    const button = screen.getByRole('button', { name: 'Switch tool: Inventory' });
    expect(button).toHaveAttribute('data-compact');
    expect(button).not.toHaveTextContent('Inventory');
  });
});
