import { render, screen, within } from '@testing-library/react';
import { ChartCard } from './ChartCard';
import styles from './ChartCard.module.css';

const chart = <svg role="img" aria-label="Bar chart" />;

describe('ChartCard', () => {
  it('is a figure named by its head', () => {
    render(
      <ChartCard eyebrow="Emissions against the targets" subtitle="Tonnes CO₂e a year">
        {chart}
      </ChartCard>,
    );
    const figure = screen.getByRole('figure', {
      name: 'Emissions against the targets Tonnes CO₂e a year',
    });
    expect(figure.tagName).toBe('FIGURE');
    expect(figure).toHaveClass(styles.root!);
    const head = figure.firstElementChild!;
    expect(head.tagName).toBe('FIGCAPTION');
    expect(head).toHaveClass(styles.head!);
    expect(figure).toHaveAttribute('aria-labelledby', head.id);
    expect(screen.getByText('Emissions against the targets')).toHaveClass(styles.eyebrow!);
    expect(screen.getByText('Tonnes CO₂e a year')).toHaveClass(styles.subtitle!);
  });

  it('holds the chart in its own part', () => {
    render(<ChartCard eyebrow="Completeness">{chart}</ChartCard>);
    expect(screen.getByRole('img', { name: 'Bar chart' }).parentElement).toHaveClass(styles.chart!);
  });

  it('shows the head with the eyebrow alone, and no head when neither text is given', () => {
    const { container, rerender } = render(<ChartCard eyebrow="Completeness">{chart}</ChartCard>);
    expect(screen.getByRole('figure', { name: 'Completeness' })).toBeInTheDocument();
    expect(container.querySelector(`.${styles.subtitle}`)).toBeNull();

    rerender(<ChartCard aria-label="Completeness per sector">{chart}</ChartCard>);
    expect(container.querySelector('figcaption')).toBeNull();
    const figure = screen.getByRole('figure', { name: 'Completeness per sector' });
    expect(figure).not.toHaveAttribute('aria-labelledby');
  });

  it("keeps the caller's own name", () => {
    render(
      <>
        <h2 id="heading">Emissions over time</h2>
        <ChartCard eyebrow="Completeness" aria-labelledby="heading">
          {chart}
        </ChartCard>
      </>,
    );
    expect(screen.getByRole('figure', { name: 'Emissions over time' })).toBeInTheDocument();
  });

  it('shows the footer under a line when it is given', () => {
    const { container, rerender } = render(<ChartCard eyebrow="Completeness">{chart}</ChartCard>);
    expect(container.querySelector(`.${styles.footer}`)).toBeNull();

    rerender(
      <ChartCard eyebrow="Completeness" footer="Estimated">
        {chart}
      </ChartCard>,
    );
    const footer = screen.getByText('Estimated');
    expect(footer).toHaveClass(styles.footer!);
    expect(footer).toHaveAttribute('data-divider');

    rerender(
      <ChartCard eyebrow="Completeness" footer="Estimated" divider={false}>
        {chart}
      </ChartCard>,
    );
    expect(screen.getByText('Estimated')).not.toHaveAttribute('data-divider');
  });

  it('passes other attributes and a class name to the figure', () => {
    render(
      <ChartCard eyebrow="Completeness" id="completeness" className="mine">
        {chart}
      </ChartCard>,
    );
    const figure = screen.getByRole('figure');
    expect(figure).toHaveAttribute('id', 'completeness');
    expect(figure).toHaveClass(styles.root!, 'mine');
  });
});

describe('ChartCard.Legend', () => {
  it('is a list of keys with their labels', () => {
    render(
      <ChartCard.Legend aria-label="Legend">
        <ChartCard.LegendItem>Estimated</ChartCard.LegendItem>
        <ChartCard.LegendItem variant="stipple">Not estimated (NE)</ChartCard.LegendItem>
      </ChartCard.Legend>,
    );
    const list = screen.getByRole('list', { name: 'Legend' });
    expect(list.tagName).toBe('UL');
    expect(list).toHaveClass(styles.legend!);
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveClass(styles.legendItem!);
    expect(items[0]).toHaveTextContent('Estimated');

    const solid = items[0]!.querySelector(`.${styles.legendKey}`)!;
    expect(solid).toHaveAttribute('data-variant', 'solid');
    expect(solid).toHaveAttribute('aria-hidden', 'true');
    expect(solid).not.toHaveAttribute('style');
    const stipple = items[1]!.querySelector(`.${styles.legendKey}`)!;
    expect(stipple).toHaveAttribute('data-variant', 'stipple');
  });

  it('draws the key in the colour of its series', () => {
    render(
      <ChartCard.Legend>
        <ChartCard.LegendItem color="var(--gds-color-data-sector-waste)">
          Waste
        </ChartCard.LegendItem>
      </ChartCard.Legend>,
    );
    const key = screen.getByRole('listitem').querySelector(`.${styles.legendKey}`)!;
    expect(key.getAttribute('style')).toContain('var(--gds-color-data-sector-waste)');
  });
});
