import { render, screen } from '@testing-library/react';
import { Badge } from './Badge';
import styles from './Badge.module.css';

describe('Badge', () => {
  it('carries kind and variant as data attributes and keeps the text', () => {
    render(
      <Badge kind="good" variant="solid" dot>
        Submitted
      </Badge>,
    );
    const b = screen.getByText('Submitted').closest(`.${styles.root}`)!;
    expect(b).toHaveAttribute('data-kind', 'good');
    expect(b).toHaveAttribute('data-variant', 'solid');
    expect(b.querySelector(`.${styles.dot}`)).toBeInTheDocument();
  });

  it('is a neutral, subtle badge with no dot by default', () => {
    render(<Badge>Not started</Badge>);
    const b = screen.getByText('Not started').closest(`.${styles.root}`)!;
    expect(b).toHaveAttribute('data-kind', 'neutral');
    expect(b).toHaveAttribute('data-variant', 'subtle');
    expect(b.querySelector(`.${styles.dot}`)).toBeNull();
  });

  it('hides the dot from assistive technology and keeps the label as written', () => {
    render(
      <Badge kind="warning" dot>
        3 missing
      </Badge>,
    );
    const label = screen.getByText('3 missing');
    expect(label).toHaveClass(styles.label!);
    expect(label.previousElementSibling).toHaveAttribute('aria-hidden', 'true');
  });

  it('passes span attributes to the root', () => {
    render(
      <Badge kind="critical" title="Rejected by the reviewer" className="mine">
        Rejected
      </Badge>,
    );
    const b = screen.getByTitle('Rejected by the reviewer');
    expect(b).toHaveClass(styles.root!, 'mine');
    expect(b).toHaveAttribute('data-kind', 'critical');
  });
});
