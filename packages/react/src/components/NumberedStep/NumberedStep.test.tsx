import { render, screen } from '@testing-library/react';
import { NumberedStep } from './NumberedStep';
import styles from './NumberedStep.module.css';

const step = {
  number: '01',
  title: 'Check what was imported',
  description: 'Values from the Inventory app arrive with source and date.',
};

describe('NumberedStep', () => {
  it('renders number, title and description on the default layer with a divider', () => {
    const { container } = render(<NumberedStep {...step} />);
    const root = container.firstElementChild!;
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-on', 'default');
    expect(root).toHaveAttribute('data-divider');
    expect(root).not.toHaveAttribute('data-highlighted');
    expect(screen.getByText('01')).toHaveClass(styles.number!);
    expect(screen.getByText('Check what was imported')).toHaveClass(styles.title!);
    expect(screen.getByText(/Values from the Inventory app/)).toHaveClass(styles.description!);
  });

  it('sets layer, highlight and divider from props', () => {
    const { container } = render(
      <NumberedStep {...step} on="inverse" highlighted divider={false} />,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveAttribute('data-on', 'inverse');
    expect(root).toHaveAttribute('data-highlighted');
    expect(root).not.toHaveAttribute('data-divider');
  });

  it('shows the note with a dot that is hidden from assistive technology', () => {
    const { container, rerender } = render(<NumberedStep {...step} />);
    expect(container.querySelector(`.${styles.note}`)).toBeNull();
    rerender(<NumberedStep {...step} note="You edited waterborne navigation on 17 May" />);
    const note = screen.getByText('You edited waterborne navigation on 17 May');
    expect(note).toHaveClass(styles.note!);
    expect(note.querySelector(`.${styles.dot}`)).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows no description when there is none', () => {
    const { container } = render(<NumberedStep number="02" title="Send it" />);
    expect(container.querySelector(`.${styles.description}`)).toBeNull();
  });

  it('takes children in place of the description', () => {
    render(
      <NumberedStep number="03" title="Review">
        <a href="/review">Open the review</a>
      </NumberedStep>,
    );
    expect(screen.getByRole('link', { name: 'Open the review' }).parentElement).toHaveClass(
      styles.description!,
    );
  });

  it('reads in order: number, note, title, description', () => {
    const { container } = render(<NumberedStep {...step} note="Edited" />);
    expect(container.textContent).toBe(
      '01EditedCheck what was importedValues from the Inventory app arrive with source and date.',
    );
  });

  it('passes other attributes and a class to the root', () => {
    const { container } = render(<NumberedStep {...step} className="mine" id="step-1" />);
    expect(container.firstElementChild).toHaveClass(styles.root!, 'mine');
    expect(container.firstElementChild).toHaveAttribute('id', 'step-1');
  });
});
