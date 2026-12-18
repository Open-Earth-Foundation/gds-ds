import { render, screen } from '@testing-library/react';
import { Alert } from './Alert';
import styles from './Alert.module.css';

describe('Alert', () => {
  it('uses role=status for non-critical and role=alert for critical', () => {
    const { rerender } = render(<Alert kind="warning" title="3 sub-sectors have no data" />);
    expect(screen.getByRole('status')).toHaveAttribute('data-kind', 'warning');
    rerender(
      <Alert kind="critical" title="Import failed">
        Row 42 has a unit the template does not accept.
      </Alert>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Row 42');
  });

  it('is an info alert at the small size by default', () => {
    render(<Alert title="Reporting window opens 1 February" />);
    const alert = screen.getByRole('status');
    expect(alert).toHaveClass(styles.root!);
    expect(alert).toHaveAttribute('data-kind', 'info');
    expect(alert).toHaveAttribute('data-size', 'small');
  });

  it('carries every kind and the size as data attributes', () => {
    for (const kind of ['info', 'good', 'warning', 'critical'] as const) {
      const { container, unmount } = render(<Alert kind={kind} size="small" title="Title" />);
      const root = container.querySelector(`.${styles.root}`);
      expect(root).toHaveAttribute('data-kind', kind);
      expect(root).toHaveAttribute('data-size', 'small');
      unmount();
    }
  });

  it('hides the icon from assistive technology: the words carry the status', () => {
    const { container } = render(<Alert kind="good" title="Inventory submitted" />);
    const icon = container.querySelector(`.${styles.icon} svg`);
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('Inventory submitted');
  });

  it('shows the text and the action only when they are given', () => {
    const { container, rerender } = render(<Alert title="Import failed" />);
    expect(container.querySelector(`.${styles.text}`)).toBeNull();
    expect(container.querySelector(`.${styles.action}`)).toBeNull();
    rerender(
      <Alert title="Import failed" action={<button type="button">Try again</button>}>
        Row 42 has a unit the template does not accept.
      </Alert>,
    );
    expect(container.querySelector(`.${styles.text}`)).toHaveTextContent('Row 42');
    expect(container.querySelector(`.${styles.action}`)).toContainElement(
      screen.getByRole('button', { name: 'Try again' }),
    );
  });

  it('lets the caller change the role and pass other attributes', () => {
    render(<Alert kind="warning" title="Session ends in 2 minutes" role="alert" id="session" />);
    expect(screen.getByRole('alert')).toHaveAttribute('id', 'session');
  });
});
