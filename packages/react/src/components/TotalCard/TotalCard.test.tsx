import { render, screen } from '@testing-library/react';
import { TotalCard } from './TotalCard';
import styles from './TotalCard.module.css';

describe('TotalCard', () => {
  it('shows the title as a level 3 heading and the value with its unit', () => {
    const { container } = render(
      <TotalCard title="Total emissions 2026" value="1.477.300" unit="tCO₂e" />,
    );
    expect(container.firstElementChild).toHaveClass(styles.root!);
    expect(screen.getByRole('heading', { level: 3, name: 'Total emissions 2026' })).toHaveClass(
      styles.title!,
    );
    expect(container.querySelector(`.${styles.figure}`)).toHaveTextContent('1.477.300tCO₂e');
    expect(container.querySelector(`.${styles.value}`)).toHaveTextContent('1.477.300');
    expect(container.querySelector(`.${styles.unit}`)).toHaveTextContent('tCO₂e');
  });

  it('sets the heading level', () => {
    render(<TotalCard title="Total" value="1" headingLevel={2} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Total' })).toBeInTheDocument();
  });

  it('shows the meta line and the unit only when they are given', () => {
    const { container, rerender } = render(<TotalCard title="Total" value="1" />);
    expect(container.querySelector(`.${styles.meta}`)).toBeNull();
    expect(container.querySelector(`.${styles.unit}`)).toBeNull();
    rerender(<TotalCard title="Total" value="1" meta="Excluding grid-supplied generation" />);
    expect(container.querySelector(`.${styles.meta}`)).toHaveTextContent(
      'Excluding grid-supplied generation',
    );
  });

  it('has no layer attribute: it is the inverse surface by itself', () => {
    const { container } = render(<TotalCard title="Total" value="1" />);
    expect(container.firstElementChild).not.toHaveAttribute('data-on');
  });

  it('passes other attributes and the class name to the root', () => {
    const { container } = render(
      <TotalCard title="Total" value="1" className="mine" id="total" aria-label="Grand total" />,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveClass(styles.root!, 'mine');
    expect(root).toHaveAttribute('id', 'total');
    expect(root).toHaveAttribute('aria-label', 'Grand total');
  });
});
