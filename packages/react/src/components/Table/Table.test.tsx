import { render, screen, within } from '@testing-library/react';
import { Table } from './Table';
import styles from './Table.module.css';

describe('Table', () => {
  it('renders semantic table markup with convention attributes', () => {
    render(
      <Table.Root striped>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Sub-sector</Table.HeaderCell>
            <Table.HeaderCell numeric>tCO₂e</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row selected>
            <Table.Cell>Residential</Table.Cell>
            <Table.Cell numeric>412 300</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );
    expect(screen.getByRole('table')).toHaveAttribute('data-striped');
    expect(screen.getByRole('columnheader', { name: 'tCO₂e' })).toHaveAttribute('data-numeric');
    expect(screen.getByRole('cell', { name: '412 300' })).toHaveAttribute('data-numeric');
    expect(screen.getByRole('row', { selected: true })).toHaveTextContent('Residential');
  });

  it('puts the row state and editable on the row as data attributes', () => {
    render(
      <Table.Root>
        <Table.Body>
          <Table.Row data-testid="plain">
            <Table.Cell>a</Table.Cell>
          </Table.Row>
          <Table.Row data-testid="active" state="active" editable>
            <Table.Cell>b</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );
    const plain = screen.getByTestId('plain');
    expect(plain).toHaveAttribute('data-state', 'default');
    expect(plain).not.toHaveAttribute('data-editable');
    expect(plain).not.toHaveAttribute('data-selected');
    const active = screen.getByTestId('active');
    expect(active).toHaveAttribute('data-state', 'active');
    expect(active).toHaveAttribute('data-editable');
  });

  it('names a row with a row header, and shows a note under a cell', () => {
    render(
      <Table.Root>
        <Table.Body>
          <Table.Row>
            <Table.RowHeader note="Your inventory does not split this out.">
              Heating oil
            </Table.RowHeader>
            <Table.Cell secondary>Meridia Energy Agency</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );
    const header = screen.getByRole('rowheader');
    expect(header).toHaveAttribute('scope', 'row');
    expect(header.querySelector(`.${styles.primary}`)).toHaveTextContent('Heating oil');
    expect(header.querySelector(`.${styles.note}`)).toHaveTextContent(
      'Your inventory does not split this out.',
    );
    expect(screen.getByRole('row', { name: /Heating oil/ })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Meridia Energy Agency' })).toHaveAttribute(
      'data-secondary',
    );
  });

  it('renders a detail as a full-width row after its row', () => {
    render(
      <Table.Root>
        <Table.Body>
          <Table.Row state="saved">
            <Table.Cell>a</Table.Cell>
            <Table.Cell>b</Table.Cell>
          </Table.Row>
          <Table.Detail colSpan={2} flush>
            Saved
          </Table.Detail>
        </Table.Body>
      </Table.Root>,
    );
    const cell = screen.getByRole('cell', { name: 'Saved' });
    expect(cell).toHaveAttribute('colspan', '2');
    expect(cell).toHaveAttribute('data-flush');
    expect(cell).toHaveClass(styles.detailCell!);
    expect(cell.parentElement).toHaveClass(styles.detail!);
    expect(cell.parentElement!.previousElementSibling).toHaveAttribute('data-state', 'saved');
  });

  it('renders the total row in the table foot', () => {
    render(
      <Table.Root>
        <Table.Body>
          <Table.Row>
            <Table.RowHeader>Heating oil</Table.RowHeader>
            <Table.Cell>30.200</Table.Cell>
          </Table.Row>
        </Table.Body>
        <Table.Foot>
          <Table.TotalRow>
            <Table.RowHeader>Subtotal</Table.RowHeader>
            <Table.Cell>355.500</Table.Cell>
          </Table.TotalRow>
        </Table.Foot>
      </Table.Root>,
    );
    const foot = screen.getByRole('table').querySelector('tfoot')!;
    const total = within(foot).getByRole('row', { name: 'Subtotal 355.500' });
    expect(total).toHaveClass(styles.totalRow!);
    expect(within(total).getByRole('rowheader')).toHaveTextContent('Subtotal');
  });

  it('renders the empty state across the columns', () => {
    render(
      <Table.Root>
        <Table.Body>
          <Table.Empty colSpan={3}>No entries yet.</Table.Empty>
        </Table.Body>
      </Table.Root>,
    );
    expect(screen.getByRole('cell', { name: 'No entries yet.' })).toHaveAttribute('colspan', '3');
  });

  describe('when it scrolls sideways', () => {
    const table = (
      <Table.Root aria-label="Emissions by sub-sector">
        <Table.Body>
          <Table.Row>
            <Table.Cell>Residential</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    );
    const sizes = (scrollWidth: number, clientWidth: number) => {
      vi.stubGlobal(
        'ResizeObserver',
        class {
          observe() {}
          disconnect() {}
        },
      );
      vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(scrollWidth);
      vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(clientWidth);
    };
    afterEach(() => {
      vi.unstubAllGlobals();
      vi.restoreAllMocks();
    });

    it('puts the wrapper in the tab order as a region named by the table', () => {
      sizes(900, 320);
      render(table);
      const region = screen.getByRole('region', { name: 'Emissions by sub-sector' });
      expect(region).toHaveAttribute('tabindex', '0');
      expect(within(region).getByRole('table')).toBeInTheDocument();
    });

    it('adds no tab stop and no region while the table fits', () => {
      sizes(320, 320);
      render(table);
      expect(screen.queryByRole('region')).not.toBeInTheDocument();
      expect(screen.getByRole('table').parentElement).not.toHaveAttribute('tabindex');
    });

    it('leaves a visually hidden table alone', () => {
      sizes(900, 1);
      render(table);
      expect(screen.getByRole('table').parentElement).not.toHaveAttribute('tabindex');
    });
  });
});
