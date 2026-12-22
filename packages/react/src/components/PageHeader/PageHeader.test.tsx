import { render, screen } from '@testing-library/react';
import { PageHeader } from './PageHeader';
import styles from './PageHeader.module.css';

describe('PageHeader', () => {
  it('is a header with the title as a level 1 heading', () => {
    const { container } = render(<PageHeader title="Emissions Inventory" />);
    const root = container.querySelector('header')!;
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-size', 'page');
    const title = screen.getByRole('heading', { level: 1, name: 'Emissions Inventory' });
    expect(title).toHaveClass(styles.title!);
  });

  it('sets the heading level with `as`', () => {
    render(<PageHeader title="Stationary energy" as="h2" size="section" />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Stationary energy' }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
  });

  it.each(['page', 'hero', 'section'] as const)('carries data-size="%s"', (size) => {
    const { container } = render(<PageHeader title="Title" size={size} />);
    expect(container.querySelector('header')).toHaveAttribute('data-size', size);
  });

  it('shows only the title when nothing else is given', () => {
    const { container } = render(<PageHeader title="Title" />);
    expect(container.querySelector(`.${styles.contextRow}`)).toBeNull();
    expect(container.querySelector(`.${styles.description}`)).toBeNull();
    expect(container.querySelector(`.${styles.status}`)).toBeNull();
    expect(container.querySelector(`.${styles.actions}`)).toBeNull();
    expect(container.querySelector(`.${styles.figure}`)).toBeNull();
  });

  it('shows each part when its content is given, in the order of the design', () => {
    const { container } = render(
      <PageHeader
        title="Emissions Inventory"
        context="Your report 2027"
        description="Riverton, GPC, 2026"
        utilities={<button type="button">Add data</button>}
        status="1 change since the 12 May version"
        actions={<button type="button">Continue report</button>}
        figure="1,478,000"
        unit="tCO2e"
        figureCaption="4.3 tCO2e per person"
      />,
    );
    expect(screen.getByText('Your report 2027')).toHaveClass(styles.context!);
    expect(screen.getByText('Riverton, GPC, 2026')).toHaveClass(styles.description!);
    expect(screen.getByText('1 change since the 12 May version')).toHaveClass(styles.status!);
    expect(screen.getByText('1,478,000')).toHaveClass(styles.value!);
    expect(screen.getByText('tCO2e')).toHaveClass(styles.unit!);
    expect(screen.getByText('4.3 tCO2e per person')).toHaveClass(styles.figureCaption!);
    expect(screen.getByRole('button', { name: 'Add data' }).parentElement).toHaveClass(
      styles.utilities!,
    );
    expect(screen.getByRole('button', { name: 'Continue report' }).parentElement).toHaveClass(
      styles.actions!,
    );

    const root = container.querySelector('header')!;
    expect([...root.children].map((el) => el.className)).toEqual([styles.contextRow, styles.body]);
    const text = container.querySelector(`.${styles.text}`)!;
    expect([...text.children].map((el) => el.className)).toEqual([
      styles.title,
      styles.description,
      styles.status,
      styles.actions,
    ]);
  });

  it('keeps the utilities when there is no context', () => {
    const { container } = render(
      <PageHeader title="Title" utilities={<a href="#about">About</a>} />,
    );
    expect(container.querySelector(`.${styles.contextRow}`)).not.toBeNull();
    expect(container.querySelector(`.${styles.context}`)).toBeNull();
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
  });

  it('shows the unit and the caption only with a figure', () => {
    render(<PageHeader title="Title" unit="tCO2e" figureCaption="per person" />);
    expect(screen.queryByText('tCO2e')).not.toBeInTheDocument();
    expect(screen.queryByText('per person')).not.toBeInTheDocument();
  });

  it('passes other props and a class to the header', () => {
    const { container } = render(
      <PageHeader title="Title" id="head" aria-label="Page" className="mine" />,
    );
    const root = container.querySelector('header')!;
    expect(root).toHaveAttribute('id', 'head');
    expect(root).toHaveAttribute('aria-label', 'Page');
    expect(root).toHaveClass(styles.root!, 'mine');
  });
});
