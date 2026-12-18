import { render, screen } from '@testing-library/react';
import { ReportYear } from './ReportYear';
import styles from './ReportYear.module.css';

describe('ReportYear', () => {
  it('renders the year and the label as text, carried in by default', () => {
    const { container } = render(<ReportYear year="2026" label="Carried in" />);
    const root = container.firstElementChild!;
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-state', 'carried-in');
    expect(screen.getByText('2026')).toHaveClass(styles.year!);
    expect(screen.getByText('Carried in')).toHaveClass(styles.label!);
  });

  it.each(['carried-in', 'no-report', 'approved', 'draft'] as const)(
    'sets data-state for %s',
    (state) => {
      const { container } = render(<ReportYear year="2025" state={state} label="Status" />);
      expect(container.firstElementChild).toHaveAttribute('data-state', state);
    },
  );

  it('reads the year before the label', () => {
    const { container } = render(<ReportYear year="2027" state="draft" label="Draft" />);
    expect(container.textContent).toBe('2027Draft');
  });

  it('shows no label when there is none', () => {
    const { container } = render(<ReportYear year="2024" state="no-report" />);
    expect(container.querySelector(`.${styles.label}`)).toBeNull();
  });

  it('is static text: no link, no button, not in the tab order', () => {
    const { container } = render(<ReportYear year="2026" state="approved" label="Approved" />);
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    expect(container.firstElementChild).not.toHaveAttribute('tabindex');
  });

  it('passes other attributes and a class to the root', () => {
    const { container } = render(<ReportYear year="2026" className="mine" id="y-2026" />);
    expect(container.firstElementChild).toHaveClass(styles.root!, 'mine');
    expect(container.firstElementChild).toHaveAttribute('id', 'y-2026');
  });
});
