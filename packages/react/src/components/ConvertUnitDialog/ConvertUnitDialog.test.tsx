import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConvertUnitDialog } from './ConvertUnitDialog';
import type { ConvertUnitDialogProps } from './ConvertUnitDialog';

const units = [
  { value: 'm3', label: 'm³' },
  { value: 'kwh', label: 'kWh' },
];
const factor: Record<string, number> = { m3: 2, kwh: 10 };
const convert = (value: string, from: string) => {
  const amount = Number(value);
  return value && Number.isFinite(amount) ? amount * (factor[from] ?? 0) : null;
};

function Dialog(props: Partial<ConvertUnitDialogProps>) {
  return (
    <ConvertUnitDialog
      trigger={<button type="button">Convert the unit</button>}
      units={units}
      toUnit="TJ"
      convert={convert}
      {...props}
    />
  );
}

describe('ConvertUnitDialog', () => {
  it('opens from the trigger as a dialog named by its title, on the inverse layer', async () => {
    render(<Dialog note="Natural gas: 35.48 MJ per m³" />);
    const trigger = screen.getByRole('button', { name: 'Convert the unit' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', { name: 'Convert to TJ' });
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(dialog).toHaveAttribute('data-on', 'inverse');
    expect(dialog).toHaveAttribute('data-size', 'md');
    expect(within(dialog).getByRole('textbox', { name: 'Value' })).toBeInTheDocument();
    expect(within(dialog).getByRole('combobox', { name: 'Unit' })).toHaveTextContent('m³');
    expect(within(dialog).getByText('Natural gas: 35.48 MJ per m³')).toBeInTheDocument();
    expect(
      within(dialog).getByText('Nothing is saved until you press Save in the row.'),
    ).toBeInTheDocument();
  });

  it('has no figure and a disabled main action until there is an amount', async () => {
    render(<Dialog defaultOpen />);
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByRole('status')).toHaveTextContent('–');
    expect(within(dialog).getByRole('button', { name: 'Use TJ' })).toBeDisabled();
  });

  it('shows what convert gives back and passes it to onUse, then closes', async () => {
    const user = userEvent.setup();
    const onUse = vi.fn();
    const onValueChange = vi.fn();
    render(<Dialog defaultOpen onUse={onUse} onValueChange={onValueChange} />);
    const dialog = await screen.findByRole('dialog');
    await user.type(within(dialog).getByRole('textbox', { name: 'Value' }), '21');
    expect(onValueChange).toHaveBeenLastCalledWith('21');
    expect(within(dialog).getByRole('status')).toHaveTextContent('42 TJ');
    await user.click(within(dialog).getByRole('button', { name: 'Use 42 TJ' }));
    expect(onUse).toHaveBeenCalledWith(42, 'TJ');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes on Cancel and on Escape without calling onUse', async () => {
    const user = userEvent.setup();
    const onUse = vi.fn();
    render(<Dialog defaultValue="5" onUse={onUse} />);
    const trigger = screen.getByRole('button', { name: 'Convert the unit' });
    await user.click(trigger);
    await user.click(await screen.findByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await user.click(trigger);
    await screen.findByRole('dialog');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(onUse).not.toHaveBeenCalled();
  });

  it('starts from the unit it is given and shows a result the parent already has', async () => {
    render(
      <Dialog
        defaultOpen
        defaultValue="88675000"
        defaultFromUnit="kwh"
        result="3,146.2"
        toUnitLabel="terajoules"
        title="Convert"
        cancelLabel="Back"
        useLabel={(figure) => `Take ${figure}`}
      />,
    );
    const dialog = await screen.findByRole('dialog', { name: 'Convert' });
    expect(within(dialog).getByRole('combobox', { name: 'Unit' })).toHaveTextContent('kWh');
    expect(within(dialog).getByRole('status')).toHaveTextContent('3,146.2 terajoules');
    expect(within(dialog).getByRole('button', { name: 'Take 3,146.2 terajoules' })).toBeEnabled();
    expect(within(dialog).getByRole('button', { name: 'Back' })).toBeInTheDocument();
  });
});
