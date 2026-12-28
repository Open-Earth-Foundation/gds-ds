import { render, screen, within } from '@testing-library/react';
import { AppShell } from './AppShell';

describe('AppShell', () => {
  it('renders landmarks and marks the current nav item', () => {
    render(
      <AppShell.Root>
        <AppShell.TopBar brand="Digital Service" />
        <AppShell.SideNav>
          <AppShell.NavGroup>Journey</AppShell.NavGroup>
          <AppShell.NavItem href="#plan" current step="1 of 4">
            Plan
          </AppShell.NavItem>
          <AppShell.NavItem href="#monitor">Monitor</AppShell.NavItem>
        </AppShell.SideNav>
        <AppShell.Main>
          <AppShell.Breadcrumb items={['Salvador', 'Plan']} />
          <AppShell.PageHeader title="Plan" />
          <AppShell.Empty title="Nothing here yet" />
        </AppShell.Main>
      </AppShell.Root>,
    );
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Plan/ })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: /Plan/ })).toHaveAttribute('data-current');
    expect(screen.getByRole('link', { name: 'Monitor' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('heading', { level: 1, name: 'Plan' })).toBeInTheDocument();
  });

  it('frames a page: the top region, the pane as main, the footer', () => {
    render(
      <AppShell.Root data-gds-tool="report" data-testid="shell">
        <AppShell.Top data-testid="top">
          <header>Top bar</header>
          <nav aria-label="Steps">Steps</nav>
        </AppShell.Top>
        <AppShell.Main>
          <h1>Report</h1>
        </AppShell.Main>
        <footer>Footer</footer>
      </AppShell.Root>,
    );
    const shell = screen.getByTestId('shell');
    expect(shell).toHaveAttribute('data-gds-tool', 'report');
    const top = screen.getByTestId('top');
    expect(within(top).getByRole('navigation', { name: 'Steps' })).toBeInTheDocument();
    const main = screen.getByRole('main');
    expect(within(main).getByRole('heading', { level: 1, name: 'Report' })).toBeInTheDocument();
    expect(main).not.toHaveAttribute('data-joins');
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('paints the sheen only when asked', () => {
    const { rerender } = render(<AppShell.Root data-testid="shell">Page</AppShell.Root>);
    expect(screen.getByTestId('shell')).not.toHaveAttribute('data-sheen');
    rerender(
      <AppShell.Root data-testid="shell" sheen>
        Page
      </AppShell.Root>,
    );
    expect(screen.getByTestId('shell')).toHaveAttribute('data-sheen');
  });

  it('says which top corner of the pane the current step joins', () => {
    const { rerender } = render(<AppShell.Main joins="start">Page</AppShell.Main>);
    expect(screen.getByRole('main')).toHaveAttribute('data-joins', 'start');
    rerender(<AppShell.Main joins="end">Page</AppShell.Main>);
    expect(screen.getByRole('main')).toHaveAttribute('data-joins', 'end');
  });

  it('names the breadcrumb and marks its last item as the page', () => {
    render(<AppShell.Breadcrumb items={['Salvador', 'Plan']} />);
    const crumb = screen.getByRole('navigation', { name: 'Breadcrumb' });
    const items = within(crumb).getAllByRole('listitem');
    expect(items[1]).toHaveAttribute('aria-current', 'page');
    expect(items[0]).not.toHaveAttribute('aria-current');
  });
});
