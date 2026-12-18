import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from './Checkbox';
import styles from './Checkbox.module.css';

describe('Checkbox', () => {
  it('toggles from the label and reflects state as data-checked', async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox onCheckedChange={onCheckedChange}>Include Scope 3</Checkbox>);
    const box = screen.getByRole('checkbox', { name: 'Include Scope 3' });
    expect(box).toHaveAttribute('data-unchecked');
    await userEvent.click(screen.getByText('Include Scope 3'));
    expect(box).toHaveAttribute('data-checked');
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
  });

  it('does not toggle when disabled', async () => {
    render(<Checkbox disabled>Locked</Checkbox>);
    const box = screen.getByRole('checkbox');
    await userEvent.click(box);
    expect(box).toHaveAttribute('data-unchecked');
    expect(box).toHaveAttribute('data-disabled');
  });

  it('toggles with the space key', async () => {
    render(<Checkbox>Include Scope 3</Checkbox>);
    const box = screen.getByRole('checkbox');
    await userEvent.tab();
    expect(box).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(box).toHaveAttribute('aria-checked', 'true');
    await userEvent.keyboard(' ');
    expect(box).toHaveAttribute('aria-checked', 'false');
  });

  it('sits on the default layer unless told otherwise', () => {
    const { container, rerender } = render(<Checkbox>Include Scope 3</Checkbox>);
    const root = container.querySelector('label')!;
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-on', 'default');
    rerender(<Checkbox on="inverse">Include Scope 3</Checkbox>);
    expect(root).toHaveAttribute('data-on', 'inverse');
  });

  it('draws the check when on and nothing when off', () => {
    const { container, rerender } = render(<Checkbox checked={false}>Include Scope 3</Checkbox>);
    expect(container.querySelector('svg')).toBeNull();
    rerender(<Checkbox checked>Include Scope 3</Checkbox>);
    const check = container.querySelector('svg')!;
    expect(check).toHaveAttribute('data-name', 'check');
    expect(check).toHaveAttribute('aria-hidden', 'true');
  });

  it('is mixed when indeterminate and draws a dash, not a check', () => {
    const { container } = render(<Checkbox indeterminate>Some sub-sectors</Checkbox>);
    const box = screen.getByRole('checkbox', { name: 'Some sub-sectors' });
    expect(box).toHaveAttribute('aria-checked', 'mixed');
    expect(box).toHaveAttribute('data-indeterminate');
    expect(container.querySelector('svg')).toBeNull();
    expect(container.querySelector(`.${styles.dash}`)).not.toBeNull();
  });

  it('takes its name from aria-label when the box stands alone', () => {
    const { container } = render(<Checkbox aria-label="Select row 1" />);
    expect(screen.getByRole('checkbox', { name: 'Select row 1' })).toBeInTheDocument();
    expect(container.querySelector(`.${styles.text}`)).toBeNull();
  });
});
