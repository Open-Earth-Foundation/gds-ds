import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ActionCard } from './ActionCard';
import styles from './ActionCard.module.css';

describe('ActionCard', () => {
  it('puts the head in a heading as one button, closed by default', () => {
    const { container } = render(
      <ActionCard title="District heating" progress="complete">
        Body
      </ActionCard>,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-progress', 'complete');
    expect(root).toHaveAttribute('data-closed');
    const heading = screen.getByRole('heading', { level: 3 });
    const trigger = screen.getByRole('button', { name: /District heating/ });
    expect(heading).toContainElement(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Body')).toBeNull();
  });

  it('sets the heading level', () => {
    render(<ActionCard title="District heating" headingLevel={2} />);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('reads the status, the title and the slots as the name of the button', () => {
    render(
      <ActionCard
        title="District heating"
        progress="in-progress"
        tag={<span>2 actions missing</span>}
        sectorTag={<span>Energy</span>}
        linkedTarget="Net zero 2040"
      />,
    );
    expect(screen.getByRole('button')).toHaveAccessibleName(
      'In progress District heating 2 actions missing Energy Net zero 2040',
    );
  });

  it('takes the status in the words of the application', () => {
    render(<ActionCard title="Fernwärme" progress="not-started" progressLabel="Nicht begonnen" />);
    expect(screen.getByRole('button')).toHaveAccessibleName('Nicht begonnen Fernwärme');
    expect(screen.getByRole('img', { name: 'Nicht begonnen' })).toHaveAttribute(
      'data-status',
      'not-started',
    );
  });

  it('shows no status icon and no empty slots when they are not given', () => {
    const { container } = render(<ActionCard title="District heating" />);
    expect(screen.queryByRole('img')).toBeNull();
    expect(container.querySelector(`.${styles.tag}`)).toBeNull();
    expect(container.querySelector(`.${styles.sectorTag}`)).toBeNull();
    expect(container.querySelector(`.${styles.linkedTarget}`)).toBeNull();
    expect(container.firstElementChild).not.toHaveAttribute('data-progress');
  });

  it('opens and closes on click and reports it', async () => {
    const onOpenChange = vi.fn();
    const { container } = render(
      <ActionCard title="District heating" onOpenChange={onOpenChange}>
        Body
      </ActionCard>,
    );
    const trigger = screen.getByRole('button');
    await userEvent.click(trigger);
    expect(onOpenChange).toHaveBeenLastCalledWith(true, expect.anything());
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('data-panel-open');
    expect(container.firstElementChild).toHaveAttribute('data-open');
    expect(screen.getByText('Body')).toBeVisible();
    expect(trigger).toHaveAttribute(
      'aria-controls',
      container.querySelector(`.${styles.panel}`)!.id,
    );
    await userEvent.click(trigger);
    expect(onOpenChange).toHaveBeenLastCalledWith(false, expect.anything());
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens with Enter and Space from the keyboard', async () => {
    render(<ActionCard title="District heating">Body</ActionCard>);
    const trigger = screen.getByRole('button');
    await userEvent.tab();
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard(' ');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('starts open with defaultOpen and follows open when controlled', async () => {
    const { rerender } = render(
      <ActionCard title="District heating" defaultOpen>
        Body
      </ActionCard>,
    );
    expect(screen.getByText('Body')).toBeVisible();
    rerender(
      <ActionCard title="District heating" open={false}>
        Body
      </ActionCard>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
  });
});
