import { render, screen } from '@testing-library/react';
import { BadgeItem } from './BadgeItem';
import styles from './BadgeItem.module.css';

const badge = {
  title: 'Mitigation badge',
  description: 'The city knows its emissions, has a target and a plan to cut them',
};

describe('BadgeItem', () => {
  it('renders a div with the title and the description', () => {
    const { container } = render(<BadgeItem {...badge} />);
    const root = container.firstElementChild!;
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass(styles.root!);
    expect(screen.getByText('Mitigation badge')).toHaveClass(styles.title!);
    expect(screen.getByText(/The city knows its emissions/)).toHaveClass(styles.description!);
  });

  it('shows no description when there is none', () => {
    const { container } = render(<BadgeItem title="Adaptation badge" />);
    expect(container.querySelector(`.${styles.description}`)).toBeNull();
  });

  it('puts the mark before the text and keeps its name', () => {
    const { container } = render(
      <BadgeItem {...badge} icon={<span role="img" aria-label="Earned" />} />,
    );
    const mark = screen.getByRole('img', { name: 'Earned' });
    expect(mark.parentElement).toHaveClass(styles.icon!);
    expect(container.firstElementChild!.firstElementChild).toBe(mark.parentElement);
  });

  it('renders no mark part without an icon', () => {
    const { container } = render(<BadgeItem {...badge} />);
    expect(container.querySelector(`.${styles.icon}`)).toBeNull();
  });

  it('reads the title before the description', () => {
    const { container } = render(<BadgeItem title="Compliant badge 2027" description="Both." />);
    expect(container.textContent).toBe('Compliant badge 2027Both.');
  });

  it('passes other attributes and a class to the root', () => {
    const { container } = render(<BadgeItem {...badge} className="mine" id="badge-1" />);
    expect(container.firstElementChild).toHaveClass(styles.root!, 'mine');
    expect(container.firstElementChild).toHaveAttribute('id', 'badge-1');
  });
});
