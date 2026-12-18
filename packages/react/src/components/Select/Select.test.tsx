import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select } from './Select';
import styles from './Select.module.css';

const options = (
  <>
    <Select.Option value="none">No changes</Select.Option>
    <Select.Option value="boundary">Yes, boundary changed</Select.Option>
    <Select.Option value="other" disabled>
      Other
    </Select.Option>
  </>
);

describe('Select', () => {
  it('names the trigger with the label and describes it with the helper', () => {
    render(
      <Select label="Changes" description="Since the last inventory" placeholder="Select an option">
        {options}
      </Select>,
    );
    const trigger = screen.getByRole('combobox', { name: 'Changes' });
    expect(trigger).toHaveAccessibleDescription('Since the last inventory');
    expect(trigger).toHaveTextContent('Select an option');
    expect(trigger).toHaveAttribute('data-placeholder');
  });

  it('shows the label of the chosen value before the list has been opened', () => {
    render(
      <Select label="Changes" defaultValue="boundary">
        {options}
      </Select>,
    );
    const trigger = screen.getByRole('combobox');
    expect(trigger).toHaveTextContent('Yes, boundary changed');
    expect(trigger).not.toHaveAttribute('data-placeholder');
  });

  it('finds the options inside groups', () => {
    render(
      <Select label="Fuel" defaultValue="petrol">
        <Select.Group label="Used in this inventory">
          <Select.Option value="diesel">Diesel</Select.Option>
          <Select.Option value="petrol">Petrol</Select.Option>
        </Select.Group>
      </Select>,
    );
    expect(screen.getByRole('combobox')).toHaveTextContent('Petrol');
  });

  it('opens on click, marks the chosen option and reports a new choice', async () => {
    const onValueChange = vi.fn();
    render(
      <Select label="Changes" defaultValue="none" onValueChange={onValueChange}>
        {options}
      </Select>,
    );
    const trigger = screen.getByRole('combobox');
    await userEvent.click(trigger);
    expect(await screen.findByRole('listbox')).toBeInTheDocument();
    expect(trigger).toHaveAttribute('data-popup-open');
    const chosen = screen.getByRole('option', { name: 'No changes' });
    expect(chosen).toHaveAttribute('data-selected');
    expect(chosen).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(screen.getByRole('option', { name: 'Yes, boundary changed' }));
    expect(onValueChange).toHaveBeenCalledWith('boundary', expect.anything());
    await waitFor(() => expect(trigger).toHaveTextContent('Yes, boundary changed'));
  });

  it('chooses from the keyboard and closes on Escape', async () => {
    const onValueChange = vi.fn();
    render(
      <Select label="Changes" defaultValue="none" onValueChange={onValueChange}>
        {options}
      </Select>,
    );
    await userEvent.tab();
    const trigger = screen.getByRole('combobox');
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(screen.getByRole('listbox')).toBeInTheDocument());
    await waitFor(() => expect(screen.getByRole('option', { name: 'No changes' })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    const next = screen.getByRole('option', { name: 'Yes, boundary changed' });
    await waitFor(() => expect(next).toHaveFocus());
    expect(next).toHaveAttribute('data-highlighted');
    await userEvent.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('boundary', expect.anything());
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(screen.getByRole('listbox')).toBeInTheDocument());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it('does not choose a disabled option', async () => {
    const onValueChange = vi.fn();
    render(
      <Select label="Changes" defaultOpen onValueChange={onValueChange}>
        {options}
      </Select>,
    );
    const other = await screen.findByRole('option', { name: 'Other' });
    expect(other).toHaveAttribute('data-disabled');
    await userEvent.click(other);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('shows the second line and the meta of an option', async () => {
    render(
      <Select label="Fuel" defaultOpen>
        <Select.Option value="diesel" description="Road transport" meta="74,1 per TJ">
          Diesel
        </Select.Option>
      </Select>,
    );
    const option = await screen.findByRole('option');
    expect(option).toHaveTextContent('Road transport');
    expect(option).toHaveTextContent('74,1 per TJ');
  });

  it('marks the field invalid and shows the error instead of the description', () => {
    const { container } = render(
      <Select label="Changes" description="Since the last inventory" error="Choose one option">
        {options}
      </Select>,
    );
    expect(container.querySelector(`.${styles.root}`)).toHaveAttribute('data-invalid');
    expect(screen.queryByText('Since the last inventory')).toBeNull();
    expect(screen.getByRole('combobox')).toHaveAccessibleDescription('Choose one option');
  });

  it('does not open when disabled', async () => {
    const { container } = render(
      <Select label="Changes" disabled>
        {options}
      </Select>,
    );
    expect(container.querySelector(`.${styles.root}`)).toHaveAttribute('data-disabled');
    await userEvent.click(screen.getByRole('combobox'));
    await expect(screen.findByRole('listbox', {}, { timeout: 200 })).rejects.toThrow();
  });

  it('sets the layer on the field and on the list', async () => {
    const { container } = render(
      <Select label="Changes" on="inverse" defaultOpen>
        {options}
      </Select>,
    );
    expect(container.querySelector(`.${styles.root}`)).toHaveAttribute('data-on', 'inverse');
    expect(await screen.findByRole('listbox')).toHaveAttribute('data-on', 'inverse');
  });

  it('keeps a hidden label as the name and leaves the link out', () => {
    render(
      <Select label="Changes" hideLabel link={<a href="#help">Help</a>}>
        {options}
      </Select>,
    );
    expect(screen.getByRole('combobox', { name: 'Changes' })).toBeInTheDocument();
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says required in words and sends the value under its name', () => {
    const { container } = render(
      <Select label="Changes" name="changes" defaultValue="none" required>
        {options}
      </Select>,
    );
    expect(screen.getByRole('combobox', { name: 'Changes required' })).toBeInTheDocument();
    const input = container.querySelector('input[name="changes"]');
    expect(input).toHaveValue('none');
  });
});
