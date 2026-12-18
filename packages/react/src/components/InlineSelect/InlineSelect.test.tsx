import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InlineSelect } from './InlineSelect';
import styles from './InlineSelect.module.css';

const options = (
  <>
    <InlineSelect.Option value="secured">Secured</InlineSelect.Option>
    <InlineSelect.Option value="partial">Partially secured</InlineSelect.Option>
  </>
);

describe('InlineSelect', () => {
  it('names the trigger with the label and shows the chosen label', () => {
    render(
      <InlineSelect label="Finance" defaultValue="secured" description="In an approved budget">
        {options}
      </InlineSelect>,
    );
    const trigger = screen.getByRole('combobox', { name: 'Finance' });
    expect(trigger).toHaveTextContent('Secured');
    expect(trigger).not.toHaveAttribute('data-placeholder');
    expect(trigger).toHaveAccessibleDescription('In an approved budget');
  });

  it('shows the placeholder and marks the trigger while nothing is chosen', () => {
    render(
      <InlineSelect label="Finance" placeholder="Select an option">
        {options}
      </InlineSelect>,
    );
    const trigger = screen.getByRole('combobox');
    expect(trigger).toHaveTextContent('Select an option');
    expect(trigger).toHaveAttribute('data-placeholder');
  });

  it('sets width and layer as data attributes, fill and default first', () => {
    const { container, rerender } = render(<InlineSelect label="Finance">{options}</InlineSelect>);
    const root = container.querySelector(`.${styles.root}`);
    expect(root).toHaveAttribute('data-width', 'fill');
    expect(root).toHaveAttribute('data-on', 'default');
    rerender(
      <InlineSelect label="Finance" width="hug" on="inverse">
        {options}
      </InlineSelect>,
    );
    expect(root).toHaveAttribute('data-width', 'hug');
    expect(root).toHaveAttribute('data-on', 'inverse');
  });

  it('opens from the keyboard, chooses and gives focus back to the trigger', async () => {
    const onValueChange = vi.fn();
    render(
      <InlineSelect label="Finance" defaultValue="secured" onValueChange={onValueChange}>
        {options}
      </InlineSelect>,
    );
    await userEvent.tab();
    const trigger = screen.getByRole('combobox');
    expect(trigger).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(screen.getByRole('option', { name: 'Secured' })).toHaveFocus());
    expect(trigger).toHaveAttribute('data-popup-open');
    expect(screen.getByRole('option', { name: 'Secured' })).toHaveAttribute('data-selected');
    await userEvent.keyboard('{ArrowDown}');
    const next = screen.getByRole('option', { name: 'Partially secured' });
    await waitFor(() => expect(next).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('partial', expect.anything());
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
    expect(trigger).toHaveTextContent('Partially secured');
  });

  it('puts the list on the layer of the select', async () => {
    render(
      <InlineSelect label="Finance" on="inverse" defaultOpen>
        {options}
      </InlineSelect>,
    );
    expect(await screen.findByRole('listbox')).toHaveAttribute('data-on', 'inverse');
  });

  it('does not open when read-only', async () => {
    render(
      <InlineSelect label="Finance" defaultValue="secured" readOnly>
        {options}
      </InlineSelect>,
    );
    const trigger = screen.getByRole('combobox');
    expect(trigger).toHaveAttribute('data-readonly');
    await userEvent.click(trigger);
    await userEvent.keyboard('{Enter}');
    await expect(screen.findByRole('listbox', {}, { timeout: 200 })).rejects.toThrow();
  });

  it('does not open when disabled', async () => {
    const { container } = render(
      <InlineSelect label="Finance" defaultValue="secured" disabled>
        {options}
      </InlineSelect>,
    );
    expect(container.querySelector(`.${styles.root}`)).toHaveAttribute('data-disabled');
    await userEvent.click(screen.getByRole('combobox'));
    await expect(screen.findByRole('listbox', {}, { timeout: 200 })).rejects.toThrow();
  });

  it('shows the tag in the label row and leaves it out with a hidden label', () => {
    const { rerender } = render(
      <InlineSelect label="Finance" tag={<span>Prefilled</span>}>
        {options}
      </InlineSelect>,
    );
    expect(screen.getByText('Prefilled')).toBeInTheDocument();
    rerender(
      <InlineSelect label="Finance" hideLabel tag={<span>Prefilled</span>}>
        {options}
      </InlineSelect>,
    );
    expect(screen.queryByText('Prefilled')).toBeNull();
    expect(screen.getByRole('combobox', { name: 'Finance' })).toBeInTheDocument();
  });
});
