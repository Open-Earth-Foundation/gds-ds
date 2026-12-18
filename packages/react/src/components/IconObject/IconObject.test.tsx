import { render, screen } from '@testing-library/react';
import { Icon } from '../Icon/Icon';
import { IconObject } from './IconObject';
import styles from './IconObject.module.css';

describe('IconObject', () => {
  it('is large and default, and carries the convention attributes', () => {
    const { container } = render(
      <IconObject>
        <Icon name="check" />
      </IconObject>,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-size', 'lg');
    expect(root).toHaveAttribute('data-status', 'default');
    expect(root.querySelector('svg')).toHaveAttribute('data-name', 'check');
  });

  it('sets size and status from props', () => {
    const { container } = render(
      <IconObject size="sm" status="pending">
        <Icon name="check" />
      </IconObject>,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveAttribute('data-size', 'sm');
    expect(root).toHaveAttribute('data-status', 'pending');
    expect(root.querySelector('svg')).not.toBeNull();
  });

  it('shows no icon when empty', () => {
    const { container } = render(
      <IconObject status="empty">
        <Icon name="check" />
      </IconObject>,
    );
    expect(container.firstElementChild).toHaveAttribute('data-status', 'empty');
    expect(container.querySelector('svg')).toBeNull();
  });

  it('is decoration without a label and an image with a name with one', () => {
    const { rerender } = render(
      <IconObject>
        <Icon name="check" />
      </IconObject>,
    );
    expect(screen.queryByRole('img')).toBeNull();
    rerender(
      <IconObject label="Done">
        <Icon name="check" />
      </IconObject>,
    );
    expect(screen.getByRole('img', { name: 'Done' })).toHaveAttribute('data-status', 'default');
  });

  it('passes other attributes and a class to the root', () => {
    const { container } = render(<IconObject status="empty" className="mine" id="step-3" />);
    expect(container.firstElementChild).toHaveClass(styles.root!, 'mine');
    expect(container.firstElementChild).toHaveAttribute('id', 'step-3');
  });
});
