import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link } from './Link';
import styles from './Link.module.css';

describe('Link', () => {
  it('renders an anchor with the convention attributes', () => {
    render(<Link href="/method">Read the method</Link>);
    const a = screen.getByRole('link', { name: 'Read the method' });
    expect(a.tagName).toBe('A');
    expect(a).toHaveAttribute('href', '/method');
    expect(a).toHaveClass(styles.root!);
    expect(a).toHaveAttribute('data-variant', 'underline');
    expect(a).toHaveAttribute('data-on', 'default');
    expect(a.querySelector(`.${styles.label}`)).toHaveTextContent('Read the method');
    expect(a.querySelector('svg')).toBeNull();
  });

  it.each(['underline', 'arrow', 'action', 'subtle'] as const)('sets the %s variant', (variant) => {
    render(
      <Link href="/x" variant={variant}>
        Go
      </Link>,
    );
    expect(screen.getByRole('link', { name: 'Go' })).toHaveAttribute('data-variant', variant);
  });

  it.each(['arrow', 'action'] as const)(
    'draws the arrow after the label for %s, hidden from the name',
    (variant) => {
      render(
        <Link href="/x" variant={variant}>
          See all actions
        </Link>,
      );
      const a = screen.getByRole('link', { name: 'See all actions' });
      const arrow = a.lastElementChild!.querySelector('svg');
      expect(a.lastElementChild).toHaveClass(styles.icon!);
      expect(arrow).toHaveAttribute('data-name', 'arrow-right');
      expect(arrow).toHaveAttribute('aria-hidden', 'true');
    },
  );

  it('says which layer it sits on', () => {
    render(
      <Link href="/x" on="inverse">
        Go
      </Link>,
    );
    expect(screen.getByRole('link', { name: 'Go' })).toHaveAttribute('data-on', 'inverse');
  });

  it('passes anchor attributes and joins the class name', () => {
    render(
      <Link href="https://example.org" target="_blank" rel="noreferrer" className="mine">
        Source
      </Link>,
    );
    const a = screen.getByRole('link', { name: 'Source' });
    expect(a).toHaveAttribute('target', '_blank');
    expect(a).toHaveAttribute('rel', 'noreferrer');
    expect(a).toHaveClass(styles.root!, 'mine');
  });

  it('renders as another element through the render prop and keeps its look', () => {
    render(
      <Link variant="arrow" render={<a href="/routed" data-router="" />}>
        Open
      </Link>,
    );
    const a = screen.getByRole('link', { name: 'Open' });
    expect(a).toHaveAttribute('href', '/routed');
    expect(a).toHaveAttribute('data-router');
    expect(a).toHaveClass(styles.root!);
    expect(a).toHaveAttribute('data-variant', 'arrow');
    expect(a.querySelector('svg')).toHaveAttribute('data-name', 'arrow-right');
  });

  it('is reached with Tab and followed with Enter', async () => {
    const onClick = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
    render(
      <Link href="/x" onClick={onClick}>
        Go
      </Link>,
    );
    await userEvent.tab();
    expect(screen.getByRole('link', { name: 'Go' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
