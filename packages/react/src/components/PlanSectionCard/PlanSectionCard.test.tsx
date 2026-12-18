import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PlanSectionCard } from './PlanSectionCard';
import styles from './PlanSectionCard.module.css';
import frame from '../EmissionSectionCard/EmissionSectionCard.module.css';

describe('PlanSectionCard', () => {
  it('is the section card with its own class and the status as an attribute', () => {
    const { container } = render(<PlanSectionCard title="About the plan" status="in-progress" />);
    const root = container.firstElementChild!;
    expect(root).toHaveClass(frame.root!, styles.root!);
    expect(root).toHaveAttribute('data-status', 'in-progress');
    expect(root).toHaveAttribute('data-closed');
  });

  it('shows the status icon with the status as its name', () => {
    const { rerender } = render(<PlanSectionCard title="About the plan" status="complete" />);
    expect(screen.getByRole('img', { name: 'Complete' })).toHaveAttribute(
      'data-status',
      'complete',
    );
    rerender(<PlanSectionCard title="About the plan" status="in-progress" />);
    expect(screen.getByRole('img', { name: 'In progress' })).toBeInTheDocument();
    rerender(<PlanSectionCard title="About the plan" />);
    expect(screen.getByRole('img', { name: 'Not started' })).toBeInTheDocument();
  });

  it('takes the name of the status from statusLabel, and none when it is empty', () => {
    const { rerender } = render(
      <PlanSectionCard title="Über den Plan" status="complete" statusLabel="Abgeschlossen" />,
    );
    expect(screen.getByRole('img', { name: 'Abgeschlossen' })).toBeInTheDocument();
    rerender(
      <PlanSectionCard
        title="About the plan"
        status="not-started"
        statusLabel=""
        tag={<span>Not started</span>}
      />,
    );
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('Not started')).toBeInTheDocument();
  });

  it('puts the tag after the heading, outside the trigger', () => {
    const { container } = render(
      <PlanSectionCard
        title="Mitigation targets"
        status="in-progress"
        tag={<span>2 not in your plan</span>}
      />,
    );
    const heading = screen.getByRole('heading', { level: 3, name: 'Mitigation targets' });
    const tag = container.querySelector(`.${styles.tag}`)!;
    expect(tag).toHaveTextContent('2 not in your plan');
    expect(heading).not.toContainElement(tag as HTMLElement);
    expect(heading.nextElementSibling).toBe(tag);
  });

  it('opens with the keyboard and shows the body', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const { container } = render(
      <PlanSectionCard title="About the plan" status="complete" onOpenChange={onOpenChange}>
        Field rows
      </PlanSectionCard>,
    );
    expect(screen.queryByText('Field rows')).toBeNull();
    await user.tab();
    const trigger = screen.getByRole('button', { name: 'About the plan' });
    expect(trigger).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onOpenChange).toHaveBeenLastCalledWith(true, expect.anything());
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(container.firstElementChild).toHaveAttribute('data-open');
    expect(screen.getByText('Field rows')).toBeInTheDocument();
  });

  it('shows the meta line, the value and the unit, and sets the heading level', () => {
    const { container } = render(
      <PlanSectionCard
        title="About the plan"
        headingLevel={2}
        meta="Adopted 14 November 2024"
        value="2024–2035"
        unit="Plan period"
      />,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'About the plan' })).toBeInTheDocument();
    expect(container.querySelector(`.${frame.meta}`)).toHaveTextContent('Adopted 14 November 2024');
    expect(container.querySelector(`.${frame.value}`)).toHaveTextContent('2024–2035');
    expect(container.querySelector(`.${frame.unit}`)).toHaveTextContent('Plan period');
  });
});
