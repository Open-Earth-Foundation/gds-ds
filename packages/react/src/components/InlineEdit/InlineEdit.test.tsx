import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InlineEdit } from './InlineEdit';
import styles from './InlineEdit.module.css';

describe('InlineEdit', () => {
  it('shows the value as a button named by the hint, the label and the value', () => {
    render(<InlineEdit label="Area" defaultValue="187 km²" description="Official estimate" />);
    const button = screen.getByRole('button', { name: 'Edit Area 187 km²' });
    expect(button).toHaveAccessibleDescription('Official estimate');
    expect(screen.getByRole('group', { name: 'Area' })).toBeInTheDocument();
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('sets width, layer and state as data attributes', () => {
    const { container, rerender } = render(<InlineEdit label="Area" defaultValue="187 km²" />);
    const root = container.querySelector(`.${styles.root}`);
    expect(root).toHaveAttribute('data-width', 'fill');
    expect(root).toHaveAttribute('data-on', 'default');
    expect(root).not.toHaveAttribute('data-empty');
    rerender(<InlineEdit label="Area" value="" width="hug" on="inverse" placeholder="Add value" />);
    expect(root).toHaveAttribute('data-width', 'hug');
    expect(root).toHaveAttribute('data-on', 'inverse');
    expect(root).toHaveAttribute('data-empty');
    expect(screen.getByRole('button', { name: 'Edit Area Add value' })).toBeInTheDocument();
  });

  it('opens from the keyboard, puts focus in the input and saves on Enter', async () => {
    const onSave = vi.fn();
    const { container } = render(
      <InlineEdit label="Area" defaultValue="187 km²" onSave={onSave} />,
    );
    await userEvent.tab();
    expect(screen.getByRole('button', { name: /Area/ })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    const input = screen.getByRole('textbox', { name: 'Area' });
    expect(input).toHaveFocus();
    expect(input).toHaveValue('187 km²');
    expect(container.querySelector(`.${styles.root}`)).toHaveAttribute('data-editing');
    await userEvent.clear(input);
    await userEvent.type(input, '190 km²{Enter}');
    expect(onSave).toHaveBeenCalledWith('190 km²');
    expect(screen.queryByRole('textbox')).toBeNull();
    const button = screen.getByRole('button', { name: 'Edit Area 190 km²' });
    expect(button).toHaveFocus();
  });

  it('cancels on Escape, keeps the value and gives focus back', async () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    render(<InlineEdit label="Area" defaultValue="187 km²" onSave={onSave} onCancel={onCancel} />);
    await userEvent.click(screen.getByRole('button', { name: /Area/ }));
    await userEvent.type(screen.getByRole('textbox'), '0{Escape}');
    expect(onSave).not.toHaveBeenCalled();
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Edit Area 187 km²' })).toHaveFocus();
  });

  it('saves and cancels with the buttons, and starts each edit from the saved value', async () => {
    const onSave = vi.fn();
    render(<InlineEdit label="Area" defaultValue="187" onSave={onSave} />);
    await userEvent.click(screen.getByRole('button', { name: /Area/ }));
    await userEvent.type(screen.getByRole('textbox'), '5');
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onSave).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: /Area/ }));
    expect(screen.getByRole('textbox')).toHaveValue('187');
    await userEvent.type(screen.getByRole('textbox'), '9');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSave).toHaveBeenCalledWith('1879');
  });

  it('does not take focus when it first shows open', () => {
    render(<InlineEdit label="Area" defaultValue="187" defaultEditing />);
    expect(screen.getByRole('textbox', { name: 'Area' })).not.toHaveFocus();
  });

  it('shows the confirmation badge as a status when saved is given', () => {
    const { rerender } = render(<InlineEdit label="Area" defaultValue="187" />);
    expect(screen.queryByRole('status')).toBeNull();
    rerender(<InlineEdit label="Area" defaultValue="187" saved="Saved" />);
    expect(screen.getByRole('status')).toHaveTextContent('Saved');
  });

  it('is plain text when read-only and cannot be opened when disabled', async () => {
    const { container, rerender } = render(<InlineEdit label="Area" defaultValue="187" readOnly />);
    const root = container.querySelector(`.${styles.root}`);
    expect(root).toHaveAttribute('data-readonly');
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('187')).toBeInTheDocument();
    rerender(<InlineEdit label="Area" defaultValue="187" disabled />);
    expect(root).toHaveAttribute('data-disabled');
    const button = screen.getByRole('button', { name: /Area/ });
    expect(button).toBeDisabled();
    await userEvent.click(button);
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('shows the suffix and the tag, and leaves the tag out with a hidden label', () => {
    const { rerender } = render(
      <InlineEdit
        label="Area"
        defaultValue="187"
        suffix="2026 estimate"
        tag={<span>Prefilled</span>}
      />,
    );
    expect(screen.getByText('2026 estimate')).toBeInTheDocument();
    expect(screen.getByText('Prefilled')).toBeInTheDocument();
    rerender(<InlineEdit label="Area" defaultValue="187" hideLabel tag={<span>Prefilled</span>} />);
    expect(screen.queryByText('Prefilled')).toBeNull();
    expect(screen.getByRole('group', { name: 'Area' })).toBeInTheDocument();
  });
});
