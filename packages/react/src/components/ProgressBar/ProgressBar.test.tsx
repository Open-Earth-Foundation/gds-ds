import { render, screen } from '@testing-library/react';
import { ProgressBar } from './ProgressBar';
import styles from './ProgressBar.module.css';

describe('ProgressBar', () => {
  it('is a progress bar with a name and a value', () => {
    render(<ProgressBar value={40} aria-label="Inventory completed" />);
    const bar = screen.getByRole('progressbar', { name: 'Inventory completed' });
    expect(bar).toHaveClass(styles.root!);
    expect(bar).toHaveAttribute('aria-valuenow', '40');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(bar).toHaveAttribute('data-progressing');
  });

  it('takes its name from a visible label', () => {
    render(<ProgressBar value={70} label="Sectors reported" />);
    const bar = screen.getByRole('progressbar', { name: 'Sectors reported' });
    expect(screen.getByText('Sectors reported')).toHaveClass(styles.label!);
    expect(bar).toHaveAttribute('aria-valuenow', '70');
  });

  it('draws the fill as wide as the value', () => {
    const { container } = render(<ProgressBar value={30} aria-label="Progress" />);
    const fill = container.querySelector(`.${styles.fill}`) as HTMLElement;
    expect(fill.parentElement).toHaveClass(styles.track!);
    expect(fill.style.width).toBe('30%');
  });

  it('is complete at 100', () => {
    render(<ProgressBar value={100} aria-label="Progress" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('data-complete');
  });

  it('keeps a value outside the range at the nearest end', () => {
    const { container, rerender } = render(<ProgressBar value={140} aria-label="Progress" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
    expect((container.querySelector(`.${styles.fill}`) as HTMLElement).style.width).toBe('100%');
    rerender(<ProgressBar value={-5} aria-label="Progress" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });

  it('counts between min and max when they are given', () => {
    const { container } = render(
      <ProgressBar value={3} min={0} max={12} aria-label="Steps done" />,
    );
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuemax', '12');
    expect((container.querySelector(`.${styles.fill}`) as HTMLElement).style.width).toBe('25%');
  });
});
