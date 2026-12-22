import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IconButton } from './IconButton';
import styles from './IconButton.module.css';
import { Icon } from '../Icon/Icon';

describe('IconButton', () => {
  it('renders a native button named by aria-label, with the convention attributes', () => {
    render(
      <IconButton aria-label="Close" variant="secondary" size="sm" on="inverse">
        <Icon name="close" />
      </IconButton>,
    );
    const b = screen.getByRole('button', { name: 'Close' });
    expect(b.tagName).toBe('BUTTON');
    expect(b).toHaveClass(styles.root!);
    expect(b).toHaveAttribute('data-variant', 'secondary');
    expect(b).toHaveAttribute('data-size', 'sm');
    expect(b).toHaveAttribute('data-on', 'inverse');
  });

  it('is primary, medium and on the default layer by default', () => {
    render(
      <IconButton aria-label="Edit">
        <Icon name="edit" />
      </IconButton>,
    );
    const b = screen.getByRole('button', { name: 'Edit' });
    expect(b).toHaveAttribute('data-variant', 'primary');
    expect(b).toHaveAttribute('data-size', 'md');
    expect(b).toHaveAttribute('data-on', 'default');
  });

  it('holds the icon in its icon part, hidden from the name', () => {
    render(
      <IconButton aria-label="Search">
        <Icon name="search" />
      </IconButton>,
    );
    const b = screen.getByRole('button', { name: 'Search' });
    const icon = b.querySelector(`.${styles.icon} svg`);
    expect(icon).toHaveAttribute('data-name', 'search');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('exposes disabled through data-disabled and blocks clicks', async () => {
    const onClick = vi.fn();
    render(
      <IconButton aria-label="Close" disabled onClick={onClick}>
        <Icon name="close" />
      </IconButton>,
    );
    const b = screen.getByRole('button', { name: 'Close' });
    expect(b).toBeDisabled();
    expect(b).toHaveAttribute('data-disabled');
    await userEvent.click(b);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('is pressed with Enter and Space from the keyboard', async () => {
    const onClick = vi.fn();
    render(
      <IconButton aria-label="Close" onClick={onClick}>
        <Icon name="close" />
      </IconButton>,
    );
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });
});
