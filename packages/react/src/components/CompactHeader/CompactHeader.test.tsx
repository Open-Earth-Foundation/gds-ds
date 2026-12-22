import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CompactHeader } from './CompactHeader';

const labels = ['Overview', 'Stationary energy', 'Transportation', 'Waste', 'IPPU', 'AFOLU'];

function Bar({ count = 5, current = 1 }: { count?: number; current?: number }) {
  return (
    <CompactHeader
      tool="inventory"
      navLabel="Inventory steps"
      toolSwitcher={<button type="button">Switch tool: Inventory</button>}
      account={{ name: 'Elena Vidal', initials: 'EV' }}
    >
      {labels.slice(0, count).map((label, index) => (
        <CompactHeader.Segment key={label} href={`#${index}`} current={index === current}>
          {label}
        </CompactHeader.Segment>
      ))}
    </CompactHeader>
  );
}

describe('CompactHeader', () => {
  it('is a header with the tool, the steps as navigation and the avatar', () => {
    render(<Bar />);
    const bar = screen.getByRole('banner');
    expect(within(bar).getByText('Inventory')).toBeInTheDocument();
    expect(bar.querySelector('svg[data-tool="inventory"]')).toHaveAttribute('data-size', 'sm');
    const nav = screen.getByRole('navigation', { name: 'Inventory steps' });
    expect(within(nav).getByRole('list')).toBeInTheDocument();
    expect(within(nav).getAllByRole('listitem')).toHaveLength(5);
    expect(within(nav).getAllByRole('link')).toHaveLength(5);
    expect(screen.getByRole('img', { name: 'Elena Vidal' })).toHaveTextContent('EV');
    expect(screen.getByRole('button', { name: 'Switch tool: Inventory' })).toBeInTheDocument();
  });

  it('marks the current step and only that one', () => {
    render(<Bar current={2} />);
    const current = screen.getByRole('link', { name: 'Transportation' });
    expect(current).toHaveAttribute('aria-current', 'step');
    expect(current).toHaveAttribute('data-current');
    const other = screen.getByRole('link', { name: 'Overview' });
    expect(other).not.toHaveAttribute('aria-current');
    expect(other).not.toHaveAttribute('data-current');
  });

  it('takes any number of segments', () => {
    const { rerender } = render(<Bar count={3} />);
    expect(screen.getAllByRole('link')).toHaveLength(3);
    rerender(<Bar count={6} />);
    expect(screen.getAllByRole('link')).toHaveLength(6);
  });

  it('reaches every segment with Tab, in order', async () => {
    const user = userEvent.setup();
    render(<Bar count={3} />);
    await user.tab();
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('link', { name: 'Stationary energy' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('link', { name: 'Transportation' })).toHaveFocus();
  });

  it('renders a segment as another element', () => {
    render(
      <CompactHeader tool="report">
        <CompactHeader.Segment current render={<button type="button" />}>
          Summary
        </CompactHeader.Segment>
      </CompactHeader>,
    );
    expect(screen.getByRole('button', { name: 'Summary' })).toHaveAttribute('aria-current', 'step');
    expect(screen.getByRole('navigation', { name: 'Steps' })).toBeInTheDocument();
  });

  it('links the tool and the avatar when they have somewhere to go', () => {
    render(
      <CompactHeader
        tool="report"
        toolName="Bericht"
        homeHref="/report"
        account={{ name: 'Elena Vidal', initials: 'EV', href: '/account' }}
      >
        <CompactHeader.Segment href="#a">Summary</CompactHeader.Segment>
      </CompactHeader>,
    );
    expect(screen.getByRole('link', { name: 'Bericht' })).toHaveAttribute('href', '/report');
    expect(screen.getByRole('link', { name: 'Elena Vidal' })).toHaveAttribute('href', '/account');
  });
});
