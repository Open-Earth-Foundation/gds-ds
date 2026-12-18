import { render, screen } from '@testing-library/react';
import { Card } from './Card';
import styles from './Card.module.css';

describe('Card', () => {
  it('renders header parts and marks elevation as a data attribute', () => {
    render(
      <Card
        eyebrow="Stationary energy"
        title="Residential buildings"
        elevated
        footer={<span>footer</span>}
      >
        body
      </Card>,
    );
    expect(
      screen.getByRole('heading', { level: 3, name: 'Residential buildings' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Stationary energy')).toHaveClass(styles.eyebrow!);
    expect(screen.getByText('body').closest(`.${styles.root}`)).toHaveAttribute('data-elevated');
    expect(screen.getByText('footer').closest('footer')).toHaveClass(styles.footer!);
  });

  it('omits the header when nothing is given', () => {
    const { container } = render(<Card>only body</Card>);
    expect(container.querySelector('header')).toBeNull();
    expect(container.querySelector('footer')).toBeNull();
    expect(container.querySelector(`.${styles.root}`)).not.toHaveAttribute('data-elevated');
  });

  it('says which layer it sits on', () => {
    const { container, rerender } = render(<Card>body</Card>);
    const root = container.querySelector(`.${styles.root}`)!;
    expect(root).toHaveAttribute('data-on', 'default');
    rerender(<Card on="inverse">body</Card>);
    expect(root).toHaveAttribute('data-on', 'inverse');
  });

  it('puts actions in the header and passes section attributes to the root', () => {
    render(
      <Card title="Waste" actions={<button type="button">Open</button>} aria-label="Waste sector">
        body
      </Card>,
    );
    const region = screen.getByRole('region', { name: 'Waste sector' });
    expect(region).toHaveClass(styles.root!);
    expect(screen.getByRole('button', { name: 'Open' }).closest('header')).toHaveClass(
      styles.header!,
    );
  });
});
