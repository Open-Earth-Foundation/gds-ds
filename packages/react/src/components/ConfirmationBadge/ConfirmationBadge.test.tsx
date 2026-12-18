import { render, screen } from '@testing-library/react';
import { ConfirmationBadge } from './ConfirmationBadge';
import styles from './ConfirmationBadge.module.css';

describe('ConfirmationBadge', () => {
  it('is a status with its label as content', () => {
    render(<ConfirmationBadge>Saved</ConfirmationBadge>);
    const badge = screen.getByRole('status');
    expect(badge).toHaveClass(styles.root!);
    expect(badge).toHaveTextContent('Saved');
    expect(badge).not.toHaveAttribute('tabindex');
  });

  it('draws the check as decoration, at the small icon size', () => {
    render(<ConfirmationBadge>Saved</ConfirmationBadge>);
    const check = screen.getByRole('status').querySelector('svg')!;
    expect(check).toHaveAttribute('data-name', 'check');
    expect(check).toHaveAttribute('data-size', 'sm');
    expect(check).toHaveAttribute('aria-hidden', 'true');
  });

  it('passes attributes through and lets the caller change the role', () => {
    render(
      <ConfirmationBadge className="mine" id="saved" role="presentation">
        Saved
      </ConfirmationBadge>,
    );
    const badge = screen.getByText('Saved');
    expect(badge).toHaveClass('mine');
    expect(badge).toHaveAttribute('id', 'saved');
    expect(badge).toHaveAttribute('role', 'presentation');
  });
});
