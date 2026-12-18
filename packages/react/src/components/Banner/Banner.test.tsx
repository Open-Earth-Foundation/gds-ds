import { render, screen } from '@testing-library/react';
import { Banner } from './Banner';
import styles from './Banner.module.css';

describe('Banner', () => {
  it('is a status region that carries the title', () => {
    render(<Banner title="Working" />);
    const banner = screen.getByRole('status');
    expect(banner).toHaveClass(styles.root!);
    expect(banner).toHaveTextContent('Working');
  });

  it('sets the defaults as data attributes', () => {
    render(<Banner title="Working" />);
    const banner = screen.getByRole('status');
    expect(banner).toHaveAttribute('data-variant', 'default');
    expect(banner).toHaveAttribute('data-size', 'regular');
    expect(banner).toHaveAttribute('data-on', 'default');
  });

  it('carries variant, size and layer as data attributes', () => {
    render(<Banner title="Working" variant="subtle" size="small" on="inverse" />);
    const banner = screen.getByRole('status');
    expect(banner).toHaveAttribute('data-variant', 'subtle');
    expect(banner).toHaveAttribute('data-size', 'small');
    expect(banner).toHaveAttribute('data-on', 'inverse');
  });

  it('shows a part only when its content is given', () => {
    const { container, rerender } = render(<Banner title="Working" />);
    expect(container.querySelector(`.${styles.row}`)).toBeNull();
    expect(container.querySelector(`.${styles.action}`)).toBeNull();

    rerender(
      <Banner
        title="Working"
        tag={<span>1 change</span>}
        meta="Today · Residential buildings"
        description="Report 2027 keeps using the 12 May version"
        action={<button type="button">Make ready for Report</button>}
      />,
    );
    expect(container.querySelector(`.${styles.meta}`)).toHaveTextContent(
      '1 changeToday · Residential buildings',
    );
    expect(container.querySelector(`.${styles.description}`)).toHaveTextContent(
      'Report 2027 keeps using the 12 May version',
    );
    expect(screen.getByRole('button', { name: 'Make ready for Report' })).toBeInTheDocument();
  });

  it('shows the meta row for a tag alone and leaves the meta text out', () => {
    const { container } = render(<Banner title="Working" tag={<span>1 change</span>} />);
    expect(container.querySelector(`.${styles.meta}`)).toHaveTextContent('1 change');
    expect(container.querySelector(`.${styles.metaText}`)).toBeNull();
    expect(container.querySelector(`.${styles.description}`)).toBeNull();
  });

  it('takes children as the description, and description first when both are given', () => {
    const { container, rerender } = render(<Banner title="Working">From children</Banner>);
    expect(container.querySelector(`.${styles.description}`)).toHaveTextContent('From children');
    rerender(
      <Banner title="Working" description="From the prop">
        From children
      </Banner>,
    );
    expect(container.querySelector(`.${styles.description}`)).toHaveTextContent('From the prop');
  });

  it('lets the caller change the role and pass other attributes', () => {
    render(<Banner title="Inventory locked" role="alert" id="lock" className="mine" />);
    const banner = screen.getByRole('alert');
    expect(banner).toHaveAttribute('id', 'lock');
    expect(banner).toHaveClass(styles.root!, 'mine');
  });
});
