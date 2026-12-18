import { render, screen } from '@testing-library/react';
import { InlineToast } from './InlineToast';
import styles from './InlineToast.module.css';

describe('InlineToast', () => {
  it('is a status with the message as content', () => {
    render(<InlineToast>Saved, and your draft is updated.</InlineToast>);
    const toast = screen.getByRole('status');
    expect(toast).toHaveClass(styles.root!);
    expect(toast).toHaveTextContent('Saved, and your draft is updated.');
    expect(toast).not.toHaveAttribute('tabindex');
  });

  it('draws the check as decoration in the mark', () => {
    render(<InlineToast>Saved</InlineToast>);
    const check = screen.getByRole('status').querySelector(`.${styles.mark} svg`)!;
    expect(check).toHaveAttribute('data-name', 'check');
    expect(check).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows the meta line only when there is a meta or an action', () => {
    const { rerender } = render(<InlineToast>Saved</InlineToast>);
    expect(screen.getByRole('status').querySelector(`.${styles.metaRow}`)).toBeNull();

    rerender(
      <InlineToast meta="Edited by you" action={<a href="#restore">Restore</a>}>
        Saved
      </InlineToast>,
    );
    const row = screen.getByRole('status').querySelector(`.${styles.metaRow}`)!;
    expect(row).toHaveTextContent('Edited by you');
    expect(screen.getByRole('link', { name: 'Restore' })).toBeInTheDocument();
    expect(row).toContainElement(screen.getByRole('link', { name: 'Restore' }));
  });

  it('shows an action with no meta', () => {
    render(<InlineToast action={<a href="#restore">Restore</a>}>Saved</InlineToast>);
    expect(screen.getByRole('status').querySelector(`.${styles.meta}`)).toBeNull();
    expect(screen.getByRole('link', { name: 'Restore' })).toBeInTheDocument();
  });

  it('takes another icon in place of the mark', () => {
    render(<InlineToast icon={<span data-testid="own" />}>Saved</InlineToast>);
    expect(screen.getByTestId('own')).toBeInTheDocument();
    expect(screen.getByRole('status').querySelector(`.${styles.mark}`)).toBeNull();
  });

  it('passes attributes through and lets the caller change the role', () => {
    render(
      <InlineToast className="mine" id="saved" role="alert">
        Saved
      </InlineToast>,
    );
    const toast = screen.getByRole('alert');
    expect(toast).toHaveClass('mine');
    expect(toast).toHaveAttribute('id', 'saved');
  });
});
