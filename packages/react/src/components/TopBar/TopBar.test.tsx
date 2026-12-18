import { render, screen, within } from '@testing-library/react';
import { TopBar } from './TopBar';

describe('TopBar', () => {
  it('is the banner of a tool: context, lockup, account', () => {
    render(
      <TopBar
        tool="report"
        context={<TopBar.Context city="Riverton" line1="2027 report" line2="Open until 30 May" />}
        toolSwitcher={<button type="button">Switch tool: Report</button>}
        account={{ name: 'Elena Vidal', initials: 'EV' }}
      />,
    );
    const bar = screen.getByRole('banner');
    expect(bar).toHaveAttribute('data-type', 'tool');
    expect(bar).toHaveAttribute('data-access', 'signed-in');
    expect(within(bar).getByText('Riverton')).toBeInTheDocument();
    expect(within(bar).getByText('2027 report')).toBeInTheDocument();
    expect(within(bar).getByText('Open until 30 May')).toBeInTheDocument();
    expect(within(bar).getByText('Report')).toBeInTheDocument();
    expect(within(bar).getByText('part of Digital Service')).toBeInTheDocument();
    expect(within(bar).getByText('Elena Vidal')).toBeInTheDocument();
    expect(within(bar).getByText('EV')).toHaveAttribute('aria-hidden', 'true');
    expect(within(bar).getByRole('button', { name: 'Switch tool: Report' })).toBeInTheDocument();
    expect(bar.querySelector('svg[data-tool="report"]')).toHaveAttribute('data-tone', 'light');
  });

  it('takes the tool name and the line under it as text', () => {
    render(<TopBar tool="plan" toolName="Klimaplan" tagline="Teil des Digital Service" />);
    expect(screen.getByText('Klimaplan')).toBeInTheDocument();
    expect(screen.getByText('Teil des Digital Service')).toBeInTheDocument();
  });

  it('is the public bar of the service: logo, links in a navigation, sign in', () => {
    render(
      <TopBar
        type="digital-service"
        homeHref="/"
        links={[
          { label: 'Cities', href: '/cities' },
          { label: 'Contact', href: '/contact' },
        ]}
        signIn={<a href="/sign-in">Sign in</a>}
      />,
    );
    const bar = screen.getByRole('banner');
    expect(bar).toHaveAttribute('data-type', 'digital-service');
    expect(bar).toHaveAttribute('data-access', 'public');
    expect(screen.getByRole('link', { name: 'GCoM Digital Service' })).toHaveAttribute('href', '/');
    const nav = screen.getByRole('navigation', { name: 'Service' });
    const links = within(nav).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['Cities', 'Contact']);
    expect(links[0]).toHaveAttribute('href', '/cities');
    expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument();
    expect(bar.querySelector('svg[data-tool]')).toBeNull();
  });

  it('shows no sign-in when someone is signed in', () => {
    render(
      <TopBar
        type="digital-service"
        account={{ name: 'Elena Vidal', initials: 'EV', href: '/account' }}
        signIn={<a href="/sign-in">Sign in</a>}
      />,
    );
    expect(screen.queryByRole('link', { name: 'Sign in' })).toBeNull();
    expect(screen.getByRole('link', { name: 'Elena Vidal' })).toHaveAttribute('href', '/account');
  });

  it('renders your own account control as given', () => {
    render(
      <TopBar
        tool="report"
        account={
          <button type="button">
            <TopBar.Avatar label="Elena Vidal">EV</TopBar.Avatar>
          </button>
        }
      />,
    );
    expect(screen.getByRole('banner')).toHaveAttribute('data-access', 'signed-in');
    expect(screen.getByRole('button', { name: 'Elena Vidal' })).toBeInTheDocument();
  });

  it('puts your own start in place of the context', () => {
    render(
      <TopBar
        tool="inventory"
        start={<TopBar.BackLink href="/cities">All cities</TopBar.BackLink>}
        context={<TopBar.Context city="Riverton" />}
      />,
    );
    expect(screen.getByRole('link', { name: 'All cities' })).toHaveAttribute('href', '/cities');
    expect(screen.queryByText('Riverton')).toBeNull();
  });

  it('links the lockup of a tool to its home', () => {
    render(<TopBar tool="monitor" homeHref="/monitor" />);
    expect(screen.getByRole('link', { name: /Monitor/ })).toHaveAttribute('href', '/monitor');
  });

  it('shows the status of the context as a line', () => {
    render(<TopBar.Context city="Riverton" line1="2027 report" status="Working" />);
    expect(screen.getByText('Working')).toBeInTheDocument();
  });
});
