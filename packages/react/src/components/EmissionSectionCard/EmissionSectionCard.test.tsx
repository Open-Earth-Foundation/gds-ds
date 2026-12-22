import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EmissionSectionCard } from './EmissionSectionCard';
import styles from './EmissionSectionCard.module.css';

describe('EmissionSectionCard', () => {
  it('puts the title in a button inside a level 3 heading by default', () => {
    render(
      <EmissionSectionCard title="Transportation" value="466.300" unit="tCO₂e">
        Body
      </EmissionSectionCard>,
    );
    const heading = screen.getByRole('heading', { level: 3, name: 'Transportation' });
    const trigger = screen.getByRole('button', { name: 'Transportation' });
    expect(heading).toContainElement(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('sets the heading level', () => {
    render(<EmissionSectionCard title="Waste" headingLevel={2} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Waste' })).toBeInTheDocument();
  });

  it('is closed by default: the header only', () => {
    const { container } = render(<EmissionSectionCard title="Waste">Body</EmissionSectionCard>);
    const root = container.firstElementChild!;
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-closed');
    expect(root).not.toHaveAttribute('data-open');
    expect(screen.queryByText('Body')).toBeNull();
  });

  it('opens and closes on a press of the trigger', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const { container } = render(
      <EmissionSectionCard title="Waste" onOpenChange={onOpenChange}>
        Body
      </EmissionSectionCard>,
    );
    const trigger = screen.getByRole('button', { name: 'Waste' });
    await user.click(trigger);
    expect(onOpenChange).toHaveBeenLastCalledWith(true, expect.anything());
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('data-panel-open');
    expect(container.firstElementChild).toHaveAttribute('data-open');
    const body = screen.getByText('Body');
    expect(body).toHaveClass(styles.body!);
    expect(trigger).toHaveAttribute('aria-controls', body.closest('[id]')!.id);
    await user.click(trigger);
    expect(onOpenChange).toHaveBeenLastCalledWith(false, expect.anything());
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens with Enter and with Space', async () => {
    const user = userEvent.setup();
    render(<EmissionSectionCard title="Waste">Body</EmissionSectionCard>);
    const trigger = screen.getByRole('button', { name: 'Waste' });
    await user.tab();
    expect(trigger).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard(' ');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('can be open from the start and controlled', async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <EmissionSectionCard title="Waste" open>
        Body
      </EmissionSectionCard>,
    );
    expect(screen.getByText('Body')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Waste' }));
    expect(screen.getByText('Body')).toBeInTheDocument();
    rerender(
      <EmissionSectionCard title="Waste" open={false}>
        Body
      </EmissionSectionCard>,
    );
    expect(screen.getByRole('button', { name: 'Waste' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('shows the meta line, the value and the unit when they are given', () => {
    const { container, rerender } = render(<EmissionSectionCard title="Waste" />);
    expect(container.querySelector(`.${styles.meta}`)).toBeNull();
    expect(container.querySelector(`.${styles.figure}`)).toBeNull();
    rerender(
      <EmissionSectionCard title="Waste" meta="Imported 12 May 2027" value="18.400" unit="tCO₂e" />,
    );
    expect(container.querySelector(`.${styles.meta}`)).toHaveTextContent('Imported 12 May 2027');
    expect(container.querySelector(`.${styles.value}`)).toHaveTextContent('18.400');
    expect(container.querySelector(`.${styles.unit}`)).toHaveTextContent('tCO₂e');
    expect(container.firstElementChild).toHaveAttribute('data-figure', 'number');
  });

  it('shows the status in place of the number when the figure is muted', () => {
    const { container } = render(
      <EmissionSectionCard
        title="IPPU"
        figure="muted"
        status="Not estimated (NE)"
        value="1"
        unit="tCO₂e"
      />,
    );
    expect(container.firstElementChild).toHaveAttribute('data-figure', 'muted');
    expect(container.querySelector(`.${styles.status}`)).toHaveTextContent('Not estimated (NE)');
    expect(container.querySelector(`.${styles.value}`)).toBeNull();
    expect(container.querySelector(`.${styles.unit}`)).toBeNull();
  });

  it('keeps the meta link beside the trigger, not inside it', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <EmissionSectionCard
        title="Waste"
        meta="Imported from Inventory 2026"
        metaLink={<a href="#inventory">Open the inventory</a>}
        onOpenChange={onOpenChange}
      />,
    );
    const trigger = screen.getByRole('button', { name: 'Waste' });
    const link = screen.getByRole('link', { name: 'Open the inventory' });
    expect(trigger).not.toContainElement(link);
    await user.tab();
    expect(trigger).toHaveFocus();
    await user.tab();
    expect(link).toHaveFocus();
    await user.click(link);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('shows the empty message and its action in place of the body', () => {
    const { container } = render(
      <EmissionSectionCard
        title="IPPU"
        defaultOpen
        empty="Nothing here yet."
        emptyAction={<button type="button">Add figure</button>}
      >
        Body
      </EmissionSectionCard>,
    );
    expect(container.firstElementChild).toHaveAttribute('data-empty');
    expect(screen.getByText('Nothing here yet.')).toHaveClass(styles.empty!);
    expect(screen.getByRole('button', { name: 'Add figure' })).toBeInTheDocument();
    expect(screen.queryByText('Body')).toBeNull();
  });

  it('passes other attributes and the class name to the root', () => {
    const { container } = render(
      <EmissionSectionCard title="Waste" className="mine" id="waste" data-testid="card" />,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveClass(styles.root!, 'mine');
    expect(root).toHaveAttribute('id', 'waste');
    expect(root).toHaveAttribute('data-testid', 'card');
  });
});
