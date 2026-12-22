import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Question } from './Question';
import styles from './Question.module.css';

const question = 'Has the boundary changed since the last inventory?';

describe('Question', () => {
  it('is a group named by the question, with the Figma defaults', () => {
    render(
      <Question question={question}>
        <input aria-label={question} />
      </Question>,
    );
    const group = screen.getByRole('group', { name: question });
    expect(group.tagName).toBe('DIV');
    expect(group).toHaveClass(styles.root!);
    expect(group).toHaveAttribute('data-answer', 'choice');
    expect(group).toHaveAttribute('data-status', 'unanswered');
    expect(group).toHaveAttribute('data-requirement', 'required');
    expect(group).not.toHaveAttribute('aria-describedby');
    expect(group).toContainElement(screen.getByRole('textbox'));
  });

  it('is described by the tag and the hint, in that order', () => {
    render(
      <Question
        question={question}
        hint="Your last inventory is Inventory 2025."
        tag={<span>Required</span>}
      >
        <input aria-label={question} />
      </Question>,
    );
    expect(screen.getByRole('group', { name: question })).toHaveAccessibleDescription(
      'Required Your last inventory is Inventory 2025.',
    );
    expect(screen.getByText('Your last inventory is Inventory 2025.')).toHaveClass(styles.hint!);
  });

  it('leaves the tag and the hint out when they are not given', () => {
    const { container } = render(
      <Question question={question}>
        <input aria-label={question} />
      </Question>,
    );
    expect(container.querySelector(`.${styles.tag}`)).toBeNull();
    expect(container.querySelector(`.${styles.hint}`)).toBeNull();
  });

  it('shows the status by shape and names it', () => {
    const { rerender } = render(
      <Question question={question}>
        <input aria-label={question} />
      </Question>,
    );
    expect(screen.getByRole('img', { name: 'Not answered' })).toHaveAttribute(
      'data-status',
      'not-started',
    );
    rerender(
      <Question question={question} status="answered">
        <input aria-label={question} />
      </Question>,
    );
    expect(screen.getByRole('img', { name: 'Answered' })).toHaveAttribute(
      'data-status',
      'complete',
    );
    expect(screen.getByRole('group', { name: question })).toHaveAttribute(
      'data-status',
      'answered',
    );
  });

  it('takes a translated name for the status icon', () => {
    render(
      <Question question={question} status="answered" statusLabel="Beantwortet">
        <input aria-label={question} />
      </Question>,
    );
    expect(screen.getByRole('img', { name: 'Beantwortet' })).toBeInTheDocument();
  });

  it('hides the status icon when asked', () => {
    render(
      <Question question={question} hideStatusIcon>
        <input aria-label={question} />
      </Question>,
    );
    expect(screen.queryByRole('img')).toBeNull();
  });

  it.each(['choice', 'text', 'numbers', 'file'] as const)('sets data-answer for %s', (answer) => {
    render(
      <Question question={question} answer={answer}>
        <input aria-label={question} />
      </Question>,
    );
    expect(screen.getByRole('group', { name: question })).toHaveAttribute('data-answer', answer);
  });

  it('sets data-requirement for an optional question', () => {
    render(
      <Question question={question} requirement="optional" tag={<span>Optional</span>}>
        <input aria-label={question} />
      </Question>,
    );
    expect(screen.getByRole('group', { name: question })).toHaveAttribute(
      'data-requirement',
      'optional',
    );
  });

  it('builds the question and hint ids from its id, so a control can point at them', () => {
    render(
      <Question id="q1" question={question} hint="One sentence is enough.">
        <input aria-labelledby="q1-question" aria-describedby="q1-hint" />
      </Question>,
    );
    expect(screen.getByRole('group', { name: question })).toHaveAttribute('id', 'q1');
    const input = screen.getByRole('textbox', { name: question });
    expect(input).toHaveAccessibleDescription('One sentence is enough.');
  });

  it('adds no tab stop of its own: the first Tab lands in the answer', async () => {
    render(
      <Question question={question} answer="numbers">
        <input aria-label="Generated in the city" />
        <input aria-label="Bought from outside" />
      </Question>,
    );
    await userEvent.tab();
    expect(screen.getByRole('textbox', { name: 'Generated in the city' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('textbox', { name: 'Bought from outside' })).toHaveFocus();
  });

  it('passes other attributes and a class to the root', () => {
    render(
      <Question question={question} className="mine" data-testid="q">
        <input aria-label={question} />
      </Question>,
    );
    expect(screen.getByTestId('q')).toHaveClass(styles.root!, 'mine');
  });
});
