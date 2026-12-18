import { render, screen } from '@testing-library/react';
import { ListProgress } from './ListProgress';
import styles from './ListProgress.module.css';

const item = { title: 'Emissions Inventory 2026', state: 'complete' } as const;

describe('ListProgress', () => {
  it('renders a div with the state, the status icon and the title', () => {
    const { container } = render(<ListProgress {...item} />);
    const root = container.firstElementChild!;
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-state', 'complete');
    expect(screen.getByText('Emissions Inventory 2026')).toHaveClass(styles.title!);
    expect(screen.getByRole('img', { name: 'Complete' })).toHaveAttribute(
      'data-status',
      'complete',
    );
  });

  it.each(['complete', 'in-progress', 'not-started'] as const)(
    'draws the status icon of %s',
    (state) => {
      const { container } = render(<ListProgress title="Waste" state={state} />);
      expect(container.firstElementChild).toHaveAttribute('data-state', state);
      expect(container.querySelector('svg')).toHaveAttribute('data-status', state);
    },
  );

  it('makes the icon decoration when a tag says the state', () => {
    const { container } = render(<ListProgress {...item} tag={<span>Complete</span>} />);
    expect(screen.queryByRole('img')).toBeNull();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('Complete').parentElement).toHaveClass(styles.tag!);
  });

  it('names the icon with stateLabel, with or without a tag', () => {
    const { rerender } = render(<ListProgress {...item} stateLabel="Fertig" />);
    expect(screen.getByRole('img', { name: 'Fertig' })).toBeInTheDocument();
    rerender(<ListProgress {...item} tag={<span>Fertig</span>} stateLabel="Status: fertig" />);
    expect(screen.getByRole('img', { name: 'Status: fertig' })).toBeInTheDocument();
  });

  it('shows the meta line only when there is one', () => {
    const { container, rerender } = render(<ListProgress {...item} />);
    expect(container.querySelector(`.${styles.body}`)).toBeNull();
    rerender(<ListProgress {...item} meta="Made ready 12 May 2027 by Maria Keller" />);
    expect(screen.getByText('Made ready 12 May 2027 by Maria Keller')).toHaveClass(styles.meta!);
  });

  it('shows a progress bar named by the title when in progress with a value', () => {
    render(<ListProgress title="Transport" state="in-progress" value={50} />);
    const bar = screen.getByRole('progressbar', { name: 'Transport' });
    expect(bar).toHaveAttribute('aria-valuenow', '50');
    expect(bar.parentElement).toHaveClass(styles.bar!);
  });

  it('shows no bar without a value or in another state', () => {
    const { rerender } = render(<ListProgress title="Transport" state="in-progress" />);
    expect(screen.queryByRole('progressbar')).toBeNull();
    rerender(<ListProgress title="Transport" state="complete" value={100} />);
    expect(screen.queryByRole('progressbar')).toBeNull();
    rerender(<ListProgress title="Transport" state="not-started" value={0} />);
    expect(screen.queryByRole('progressbar')).toBeNull();
  });

  it('puts the actions at the end of the title row, in the tab order', () => {
    render(
      <ListProgress
        {...item}
        action={
          <>
            <button type="button">Download</button>
            <a href="/inventory/2026">Overview</a>
          </>
        }
      />,
    );
    const download = screen.getByRole('button', { name: 'Download' });
    expect(download.parentElement).toHaveClass(styles.actions!);
    expect(download.parentElement!.parentElement).toHaveClass(styles.head!);
    expect(screen.getByRole('link', { name: 'Overview' })).toBeInTheDocument();
    expect(download.tabIndex).toBe(0);
  });

  it('reads in order: title, tag, actions, meta', () => {
    const { container } = render(
      <ListProgress
        {...item}
        tag={<span>Complete</span>}
        action={<button type="button">Edit</button>}
        meta="Made ready"
      />,
    );
    expect(container.textContent).toBe('Emissions Inventory 2026CompleteEditMade ready');
  });

  it('passes other attributes and a class to the root', () => {
    const { container } = render(<ListProgress {...item} className="mine" id="inv-2026" />);
    expect(container.firstElementChild).toHaveClass(styles.root!, 'mine');
    expect(container.firstElementChild).toHaveAttribute('id', 'inv-2026');
  });
});
