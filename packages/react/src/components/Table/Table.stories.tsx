import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { ConvertTrigger } from '../ConvertTrigger/ConvertTrigger';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import { InlineToast } from '../InlineToast/InlineToast';
import { InlineValue } from '../InlineValue/InlineValue';
import { Link } from '../Link/Link';
import { MissingValue } from '../MissingValue/MissingValue';
import { Tag } from '../Tag/Tag';
import { Table } from './Table';

const meta = {
  title: 'Data/Table',
  component: Table.Root,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Table.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const source = 'Meridia Energy Agency, fuel statistics 2026';
/** The column widths of the Figma parts: Type 130, the three figures 150, Source 220. */
const col = {
  type: { width: 'calc(var(--gds-size-dialog-sm) * 0.40625)' },
  figure: { width: 'calc(var(--gds-size-dialog-sm) * 0.46875)' },
  source: { width: 'calc(var(--gds-size-dialog-sm) * 0.6875)' },
  toggle: { width: 'var(--gds-size-control-sm)' },
};

function Header() {
  return (
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Activity</Table.HeaderCell>
        <Table.HeaderCell style={col.type}>Type</Table.HeaderCell>
        <Table.HeaderCell style={col.figure}>Amount</Table.HeaderCell>
        <Table.HeaderCell style={col.figure}>Factor (tCO₂e)</Table.HeaderCell>
        <Table.HeaderCell style={col.figure}>Emissions (tCO₂e)</Table.HeaderCell>
        <Table.HeaderCell style={col.source}>Source</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
  );
}

/** A plain table: header, rows, a note under a cell, a secondary cell. */
export const Default: Story = {
  render: () => (
    <Table.Root>
      <Header />
      <Table.Body>
        <Table.Row>
          <Table.RowHeader>Heating oil</Table.RowHeader>
          <Table.Cell>Direct</Table.Cell>
          <Table.Cell>407,6 TJ</Table.Cell>
          <Table.Cell>74,1 per TJ</Table.Cell>
          <Table.Cell>30.200</Table.Cell>
          <Table.Cell secondary>{source}</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.RowHeader note="Your inventory does not split this out.">
            Natural gas
          </Table.RowHeader>
          <Table.Cell>Direct</Table.Cell>
          <Table.Cell>5.790,1 TJ</Table.Cell>
          <Table.Cell>56,1 per TJ</Table.Cell>
          <Table.Cell>325.300</Table.Cell>
          <Table.Cell secondary>{source}</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>
  ),
};

/** Figma Table total row, with its label across the columns, and with "Show other values" and "Show source note". */
export const TotalRow: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-xl)' }}>
      <Table.Root>
        <Header />
        <Table.Body>
          <Table.Row>
            <Table.RowHeader>Heating oil</Table.RowHeader>
            <Table.Cell>Direct</Table.Cell>
            <Table.Cell>407,6 TJ</Table.Cell>
            <Table.Cell>74,1 per TJ</Table.Cell>
            <Table.Cell>30.200</Table.Cell>
            <Table.Cell secondary>{source}</Table.Cell>
          </Table.Row>
        </Table.Body>
        <Table.Foot>
          <Table.TotalRow>
            <Table.RowHeader colSpan={4}>Residential buildings — subtotal</Table.RowHeader>
            <Table.Cell>355.500</Table.Cell>
            <Table.Cell />
          </Table.TotalRow>
        </Table.Foot>
      </Table.Root>
      <Table.Root>
        <Header />
        <Table.Foot>
          <Table.TotalRow>
            <Table.RowHeader>Residential buildings — subtotal</Table.RowHeader>
            <Table.Cell>
              <MissingValue reason="not-applicable" />
            </Table.Cell>
            <Table.Cell>
              <MissingValue reason="not-applicable" />
            </Table.Cell>
            <Table.Cell>
              <MissingValue reason="not-applicable" />
            </Table.Cell>
            <Table.Cell>355.500</Table.Cell>
            <Table.Cell secondary>Sum of the rows above</Table.Cell>
          </Table.TotalRow>
        </Table.Foot>
      </Table.Root>
    </div>
  ),
};

/** The row states the application sets, one under the other: default, active with its edit strip, expanded with its details, saved with its toast. */
export const RowStates: Story = {
  render: () => (
    <Table.Root>
      <Header />
      <Table.Body>
        <Table.Row editable>
          <Table.RowHeader>Default (hover me)</Table.RowHeader>
          <Table.Cell>Direct</Table.Cell>
          <Table.Cell>
            <InlineValue aria-label="Amount, default" value="407,6" unit="TJ" />
          </Table.Cell>
          <Table.Cell>74,1 per TJ</Table.Cell>
          <Table.Cell>30.200</Table.Cell>
          <Table.Cell secondary>{source}</Table.Cell>
        </Table.Row>
        <Table.Row state="active" editable>
          <Table.RowHeader>Active</Table.RowHeader>
          <Table.Cell>Direct</Table.Cell>
          <Table.Cell>
            <InlineValue aria-label="Amount, active" value="407,6" unit="TJ" defaultEditing />
          </Table.Cell>
          <Table.Cell>74,1 per TJ</Table.Cell>
          <Table.Cell>30.200</Table.Cell>
          <Table.Cell secondary>{source}</Table.Cell>
        </Table.Row>
        <Table.Detail colSpan={6}>
          <EditStrip was="Was 3.133,7 TJ · 175.800 tCO₂e" />
        </Table.Detail>
        <Table.Row state="expanded">
          <Table.RowHeader>Expanded</Table.RowHeader>
          <Table.Cell>Motor gasoline</Table.Cell>
          <Table.Cell>
            <InlineValue aria-label="Amount, expanded" value="407,6" unit="TJ" defaultEditing />
          </Table.Cell>
          <Table.Cell note="IPCC 2006 default.">74,1 per TJ</Table.Cell>
          <Table.Cell>30.200</Table.Cell>
          <Table.Cell secondary>{source}</Table.Cell>
        </Table.Row>
        <Table.Detail colSpan={6}>
          <EditStrip was="Result 30.200 tCO₂e" />
        </Table.Detail>
        <Table.Row state="saved" editable>
          <Table.RowHeader>Saved</Table.RowHeader>
          <Table.Cell>Direct</Table.Cell>
          <Table.Cell>
            <InlineValue aria-label="Amount, saved" value="407,6" unit="TJ" />
          </Table.Cell>
          <Table.Cell>74,1 per TJ</Table.Cell>
          <Table.Cell>30.200</Table.Cell>
          <Table.Cell secondary>{source}</Table.Cell>
        </Table.Row>
        <Table.Detail colSpan={6} flush>
          <InlineToast meta="Edited by you, Thursday 20 May 2027 · was 487,2 TJ and 36.100 tCO₂e">
            Saved, and your Report 2027 draft is updated.
          </InlineToast>
        </Table.Detail>
      </Table.Body>
    </Table.Root>
  ),
};

/** Not in Figma: striped rows, a selected row, right-aligned figures and the "no rows" state. */
export const NotInFigma: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-xl)' }}>
      <Table.Root striped>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Sub-sector</Table.HeaderCell>
            <Table.HeaderCell numeric>tCO₂e</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.RowHeader>Residential buildings</Table.RowHeader>
            <Table.Cell numeric>412.300</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.RowHeader>Commercial buildings</Table.RowHeader>
            <Table.Cell numeric>198.040</Table.Cell>
          </Table.Row>
          <Table.Row selected>
            <Table.RowHeader>Manufacturing</Table.RowHeader>
            <Table.Cell numeric>77.915</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.RowHeader>Energy industries</Table.RowHeader>
            <Table.Cell numeric>
              <MissingValue reason="not-estimated" />
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
      <Table.Root>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Sub-sector</Table.HeaderCell>
            <Table.HeaderCell numeric>tCO₂e</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Empty colSpan={2}>
            No entries for 2024 yet. Import a file or add a value.
          </Table.Empty>
        </Table.Body>
      </Table.Root>
    </div>
  ),
};

function EditStrip({
  was,
  onCancel,
  onSave,
}: {
  was: string;
  onCancel?: () => void;
  onSave?: () => void;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--gds-space-gap-md)' }}>
      <span
        style={{
          flex: 1,
          font: 'var(--gds-type-body-s)',
          color: 'var(--gds-color-content-default-secondary)',
        }}
      >
        {was}
      </span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--gds-space-gap-sm)' }}>
        <Link variant="subtle" href="#data-point">
          Open the full data point
        </Link>
        <Button variant="secondary" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button size="sm" onClick={onSave}>
          Save
        </Button>
      </span>
    </div>
  );
}

type Activity = { id: string; name: string; note?: string; type: string; amount: string };
const factor = 74.1;
const emissions = (amount: string) =>
  amount === ''
    ? null
    : Math.round(Number(amount.replace('.', '').replace(',', '.')) * factor).toLocaleString(
        'de-DE',
      );

function ActivityTableDemo() {
  const [rows, setRows] = useState<Activity[]>([
    { id: 'oil', name: 'Heating oil', type: 'Direct', amount: '407,6' },
    { id: 'gas', name: 'Natural gas', type: 'Direct', amount: '5.790,1' },
    {
      id: 'coal',
      name: 'Coal',
      note: 'Your inventory does not split this out.',
      type: '',
      amount: '',
    },
  ]);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [saved, setSaved] = useState<{ id: string; was: string } | null>({
    id: 'gas',
    was: '5.612,4',
  });

  const save = (row: Activity, value: string) => {
    setRows((all) => all.map((r) => (r.id === row.id ? { ...r, amount: value } : r)));
    setSaved({ id: row.id, was: row.amount });
    setEditing(null);
  };

  return (
    <Table.Root>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Activity</Table.HeaderCell>
          <Table.HeaderCell style={col.type}>Type</Table.HeaderCell>
          <Table.HeaderCell style={col.figure}>Amount</Table.HeaderCell>
          <Table.HeaderCell style={col.figure}>Factor (tCO₂e)</Table.HeaderCell>
          <Table.HeaderCell style={col.figure}>Emissions (tCO₂e)</Table.HeaderCell>
          <Table.HeaderCell style={col.source}>Source</Table.HeaderCell>
          <Table.HeaderCell style={col.toggle} aria-label="Details" />
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map((row) => {
          const isEditing = editing === row.id;
          const isSaved = !isEditing && saved?.id === row.id;
          const result = emissions(row.amount);
          return [
            <Table.Row
              key={row.id}
              editable
              state={isEditing ? 'active' : isSaved ? 'saved' : row.amount ? 'default' : 'empty'}
            >
              <Table.RowHeader note={row.note}>{row.name}</Table.RowHeader>
              <Table.Cell>
                {row.type || (
                  <Tag variant="solid" dot>
                    Missing value
                  </Tag>
                )}
              </Table.Cell>
              <Table.Cell>
                <InlineValue
                  aria-label={`Amount, ${row.name}`}
                  value={row.amount}
                  unit="TJ"
                  editing={isEditing}
                  onEditingChange={(open) => {
                    setEditing(open ? row.id : null);
                    if (open) setDraft(row.amount);
                  }}
                  onValueChange={setDraft}
                  onSave={(value) => save(row, value)}
                  convert={<ConvertTrigger aria-label={`Convert the unit, ${row.name}`} />}
                />
              </Table.Cell>
              <Table.Cell>74,1 per TJ</Table.Cell>
              <Table.Cell>{result ?? <MissingValue reason="not-estimated" />}</Table.Cell>
              <Table.Cell secondary>{source}</Table.Cell>
              <Table.Cell>
                <IconButton variant="tertiary" size="sm" aria-label={`Show details, ${row.name}`}>
                  <Icon name="chevron-down" />
                </IconButton>
              </Table.Cell>
            </Table.Row>,
            isEditing ? (
              <Table.Detail key={`${row.id}-strip`} colSpan={7}>
                <EditStrip
                  was={row.amount ? `Was ${row.amount} TJ · ${result} tCO₂e` : 'No value yet'}
                  onCancel={() => setEditing(null)}
                  onSave={() => save(row, draft)}
                />
              </Table.Detail>
            ) : null,
            isSaved ? (
              <Table.Detail key={`${row.id}-toast`} colSpan={7} flush>
                <InlineToast
                  meta={`Edited by you, Thursday 20 May 2027 · was ${saved.was || 'empty'} TJ`}
                  action={
                    <Link
                      variant="subtle"
                      href="#restore"
                      onClick={(event) => {
                        event.preventDefault();
                        setRows((all) =>
                          all.map((r) => (r.id === row.id ? { ...r, amount: saved.was } : r)),
                        );
                        setSaved(null);
                      }}
                    >
                      Restore the previous values
                    </Link>
                  }
                >
                  Saved, and your Report 2027 draft is updated. {row.name}, direct, is {result}{' '}
                  tCO₂e there.
                </InlineToast>
              </Table.Detail>
            ) : null,
          ];
        })}
      </Table.Body>
      <Table.Foot>
        <Table.TotalRow>
          <Table.RowHeader colSpan={4}>Residential buildings — subtotal</Table.RowHeader>
          <Table.Cell>
            {rows
              .reduce(
                (sum, r) => sum + Number(r.amount.replace('.', '').replace(',', '.') || 0) * factor,
                0,
              )
              .toLocaleString('de-DE', { maximumFractionDigits: 0 })}
          </Table.Cell>
          <Table.Cell secondary>Sum of the rows above</Table.Cell>
          <Table.Cell />
        </Table.TotalRow>
      </Table.Foot>
    </Table.Root>
  );
}

/**
 * The parts together, as Figma draws the inventory's activity table: the header, rows with an InlineValue and
 * a ConvertTrigger, a row with a missing value, the total row, and an InlineToast under the row saved last.
 * Press an amount to edit it. Enter or Save saves; Escape or Cancel cancels.
 */
export const ActivityTable: Story = {
  render: () => <ActivityTableDemo />,
};
