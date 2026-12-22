import { render, screen } from '@testing-library/react';
import { KeyFigure } from './KeyFigure';
import styles from './KeyFigure.module.css';

describe('KeyFigure', () => {
  it('renders the figure and its description, regular on the default layer with a divider', () => {
    const { container } = render(
      <KeyFigure
        value="1.478.000"
        description="tonnes CO₂e in 2026, down from 1.690.000 in 2019"
      />,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-on', 'default');
    expect(root).toHaveAttribute('data-size', 'regular');
    expect(root).toHaveAttribute('data-divider');
    expect(screen.getByText('1.478.000')).toHaveClass(styles.value!);
    expect(screen.getByText(/tonnes CO₂e in 2026/)).toHaveClass(styles.description!);
  });

  it('sets layer, size and divider from props', () => {
    const { container } = render(
      <KeyFigure value="12" description="sectors" on="inverse" size="small" divider={false} />,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveAttribute('data-on', 'inverse');
    expect(root).toHaveAttribute('data-size', 'small');
    expect(root).not.toHaveAttribute('data-divider');
  });

  it('shows the action when it is given, and no empty part when it is not', () => {
    const { container, rerender } = render(
      <KeyFigure value="12" description="sectors" action={<a href="/emissions">Emissions</a>} />,
    );
    const link = screen.getByRole('link', { name: 'Emissions' });
    expect(link.parentElement).toHaveClass(styles.action!);
    rerender(<KeyFigure value="12" />);
    expect(container.querySelector(`.${styles.action}`)).toBeNull();
    expect(container.querySelector(`.${styles.description}`)).toBeNull();
  });

  it('shows where the number comes from', () => {
    render(<KeyFigure value="1.24" provenance="Reported, 2024 inventory" />);
    expect(screen.getByText('Reported, 2024 inventory')).toHaveClass(styles.provenance!);
  });

  it('still renders the deprecated label, unit and delta with its tone', () => {
    render(
      <KeyFigure
        label="Total emissions"
        value="1.24"
        unit="MtCO₂e"
        delta="−4.2 % vs 2023"
        deltaTone="good"
        provenance="Reported, 2024 inventory"
      />,
    );
    expect(screen.getByText('Total emissions')).toHaveClass(styles.label!);
    expect(screen.getByText('MtCO₂e')).toHaveClass(styles.unit!);
    expect(screen.getByText('−4.2 % vs 2023')).toHaveAttribute('data-tone', 'good');
    expect(screen.getByText('Reported, 2024 inventory')).toHaveClass(styles.provenance!);
  });

  it('passes other attributes and a class to the root', () => {
    const { container } = render(<KeyFigure value="12" className="mine" id="total" />);
    expect(container.firstElementChild).toHaveClass(styles.root!, 'mine');
    expect(container.firstElementChild).toHaveAttribute('id', 'total');
  });
});
