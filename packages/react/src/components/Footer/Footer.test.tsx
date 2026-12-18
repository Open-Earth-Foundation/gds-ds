import { render, screen, within } from '@testing-library/react';
import { Footer } from './Footer';
import styles from './Footer.module.css';

const links = [
  { label: 'Contact', href: '/contact' },
  { label: 'Methodology', href: '/methodology' },
  { label: 'About', href: '/about' },
];

describe('Footer', () => {
  it('is a footer with the logo as its brand', () => {
    const { container } = render(<Footer />);
    const root = container.querySelector('footer')!;
    expect(root).toHaveClass(styles.root!);
    expect(screen.getByRole('img', { name: 'GCoM Digital Service' })).toHaveAttribute(
      'data-size',
      's',
    );
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    expect(container.querySelector(`.${styles.copyright}`)).toBeNull();
  });

  it('lists the links in a named navigation, in order', () => {
    render(<Footer links={links} />);
    const nav = screen.getByRole('navigation', { name: 'Footer' });
    expect(nav).toHaveClass(styles.nav!);
    expect(within(nav).getAllByRole('listitem')).toHaveLength(3);
    const anchors = within(nav).getAllByRole('link');
    expect(anchors.map((a) => a.textContent)).toEqual(['Contact', 'Methodology', 'About']);
    expect(anchors[1]).toHaveAttribute('href', '/methodology');
    expect(anchors[1]).toHaveClass(styles.link!);
  });

  it('takes another name for the navigation', () => {
    render(<Footer links={links} navLabel="Service links" />);
    expect(screen.getByRole('navigation', { name: 'Service links' })).toBeInTheDocument();
  });

  it('puts children in the navigation in place of the links', () => {
    render(
      <Footer links={links}>
        <a href="/privacy">Privacy</a>
      </Footer>,
    );
    const nav = screen.getByRole('navigation', { name: 'Footer' });
    expect(within(nav).getByRole('link', { name: 'Privacy' })).toBeInTheDocument();
    expect(within(nav).queryByRole('link', { name: 'Contact' })).not.toBeInTheDocument();
  });

  it('shows the copyright line and another brand', () => {
    render(<Footer brand={<span>City of Riverton</span>} copyright="© 2026 Digital Service." />);
    expect(screen.getByText('© 2026 Digital Service.')).toHaveClass(styles.copyright!);
    expect(screen.getByText('City of Riverton').parentElement).toHaveClass(styles.brand!);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('passes other props and a class to the footer', () => {
    const { container } = render(<Footer id="foot" className="mine" />);
    const root = container.querySelector('footer')!;
    expect(root).toHaveAttribute('id', 'foot');
    expect(root).toHaveClass(styles.root!, 'mine');
  });
});
