import { render, screen } from '@testing-library/react';
import { Logo } from './Logo';
import styles from './Logo.module.css';

describe('Logo', () => {
  it('is an image named after the service', () => {
    render(<Logo />);
    const logo = screen.getByRole('img', { name: 'GCoM Digital Service' });
    expect(logo).toHaveClass(styles.root!);
    expect(logo).toHaveAttribute('data-size', 'm');
    expect(logo).toHaveAttribute('viewBox', '0 0 179 48');
    expect(logo).toHaveAttribute('fill', 'currentColor');
  });

  it('has a lockup of its own at the small size', () => {
    render(<Logo size="s" />);
    expect(screen.getByRole('img')).toHaveAttribute('viewBox', '0 0 159 28');
  });

  it('is decoration when the label is empty', () => {
    const { container } = render(<Logo label="" />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
});
