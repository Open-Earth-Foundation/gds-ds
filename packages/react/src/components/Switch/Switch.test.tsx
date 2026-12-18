import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Switch } from './Switch';
import styles from './Switch.module.css';

describe('Switch', () => {
  it('is a switch role that toggles from the label', async () => {
    render(<Switch>Show estimated values</Switch>);
    const s = screen.getByRole('switch', { name: 'Show estimated values' });
    expect(s).toHaveAttribute('data-unchecked');
    await userEvent.click(screen.getByText('Show estimated values'));
    expect(s).toHaveAttribute('data-checked');
    expect(s).toHaveAttribute('aria-checked', 'true');
  });

  it('toggles with the space key and reports the change', async () => {
    const onCheckedChange = vi.fn();
    render(<Switch onCheckedChange={onCheckedChange}>Show estimated values</Switch>);
    const s = screen.getByRole('switch');
    await userEvent.tab();
    expect(s).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(s).toHaveAttribute('aria-checked', 'true');
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
  });

  it('does not toggle when disabled', async () => {
    render(<Switch disabled>Show estimated values</Switch>);
    const s = screen.getByRole('switch');
    await userEvent.click(screen.getByText('Show estimated values'));
    expect(s).toHaveAttribute('data-disabled');
    expect(s).toHaveAttribute('data-unchecked');
  });

  it('sits on the default layer unless told otherwise', () => {
    const { container, rerender } = render(<Switch>Show estimated values</Switch>);
    const root = container.querySelector('label')!;
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-on', 'default');
    rerender(<Switch on="inverse">Show estimated values</Switch>);
    expect(root).toHaveAttribute('data-on', 'inverse');
  });

  it('takes its name from aria-label when it stands alone', () => {
    const { container } = render(<Switch aria-label="Show estimated values" />);
    expect(screen.getByRole('switch', { name: 'Show estimated values' })).toBeInTheDocument();
    expect(container.querySelector(`.${styles.text}`)).toBeNull();
  });
});
