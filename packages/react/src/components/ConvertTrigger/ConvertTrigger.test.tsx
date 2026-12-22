import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConvertTrigger } from './ConvertTrigger';
import styles from './ConvertTrigger.module.css';

describe('ConvertTrigger', () => {
  it('is a native button named by aria-label', () => {
    render(<ConvertTrigger aria-label="Convert the unit" />);
    const b = screen.getByRole('button', { name: 'Convert the unit' });
    expect(b.tagName).toBe('BUTTON');
    expect(b).toHaveAttribute('type', 'button');
    expect(b).toHaveClass(styles.root!);
  });

  it('draws the convert icon as decoration, at the small icon size', () => {
    render(<ConvertTrigger aria-label="Convert the unit" />);
    const icon = screen.getByRole('button').querySelector('svg')!;
    expect(icon).toHaveAttribute('data-name', 'convert');
    expect(icon).toHaveAttribute('data-size', 'sm');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('is pressed with a click, Enter and Space', async () => {
    const onClick = vi.fn();
    render(<ConvertTrigger aria-label="Convert the unit" onClick={onClick} />);
    await userEvent.click(screen.getByRole('button'));
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('exposes disabled through data-disabled and blocks clicks', async () => {
    const onClick = vi.fn();
    render(<ConvertTrigger aria-label="Convert the unit" disabled onClick={onClick} />);
    const b = screen.getByRole('button');
    expect(b).toBeDisabled();
    expect(b).toHaveAttribute('data-disabled');
    await userEvent.click(b);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('takes the attributes a trigger sets on it', () => {
    render(
      <ConvertTrigger
        aria-label="Convert the unit"
        aria-haspopup="dialog"
        aria-expanded
        data-popup-open=""
        className="mine"
      />,
    );
    const b = screen.getByRole('button', { name: 'Convert the unit', expanded: true });
    expect(b).toHaveAttribute('aria-haspopup', 'dialog');
    expect(b).toHaveAttribute('data-popup-open');
    expect(b).toHaveClass('mine');
  });
});
