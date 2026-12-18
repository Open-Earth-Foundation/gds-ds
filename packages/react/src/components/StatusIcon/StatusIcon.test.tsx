import { render, screen } from '@testing-library/react';
import { StatusIcon } from './StatusIcon';
import styles from './StatusIcon.module.css';

describe('StatusIcon', () => {
  it('names the status in words by default', () => {
    render(<StatusIcon status="in-progress" />);
    const icon = screen.getByRole('img', { name: 'In progress' });
    expect(icon).toHaveClass(styles.root!);
    expect(icon).toHaveAttribute('data-status', 'in-progress');
  });

  it('tells the three statuses apart by shape', () => {
    const { container, rerender } = render(<StatusIcon status="complete" />);
    expect(container.querySelector(`.${styles.check}`)).not.toBeNull();
    rerender(<StatusIcon status="in-progress" />);
    expect(container.querySelector(`.${styles.check}`)).toBeNull();
    expect(container.querySelector(`.${styles.half}`)).not.toBeNull();
    rerender(<StatusIcon status="not-started" />);
    expect(container.querySelector(`.${styles.half}`)).toBeNull();
    expect(container.querySelector(`.${styles.ring}`)).toHaveAttribute('stroke-dasharray');
  });

  it('is decoration when the label is empty', () => {
    const { container } = render(<StatusIcon status="complete" label="" />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('img')).toBeNull();
  });
});
