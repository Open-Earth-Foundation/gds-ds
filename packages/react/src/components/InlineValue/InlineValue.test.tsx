import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { InlineValue } from './InlineValue';
import styles from './InlineValue.module.css';

const name = 'Amount, heating oil';

describe('InlineValue', () => {
  it('shows the value and its unit in a button named by the label and the value', () => {
    const { container } = render(<InlineValue aria-label={name} value="407,6" unit="TJ" />);
    const root = container.firstElementChild!;
    expect(root).toHaveClass(styles.root!);
    expect(root).not.toHaveAttribute('data-editing');
    expect(root).not.toHaveAttribute('data-empty');
    const button = screen.getByRole('button', { name: 'Amount, heating oil 407,6 TJ' });
    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveTextContent('407,6TJ');
  });

  it('is named by visible text through aria-labelledby', () => {
    render(
      <>
        <span id="col">Amount</span>
        <InlineValue aria-labelledby="col" value="12" unit="GWh" />
      </>,
    );
    expect(screen.getByRole('button', { name: 'Amount 12 GWh' })).toBeInTheDocument();
  });

  it('shows the placeholder and the edit icon when there is no value', () => {
    const { container } = render(
      <InlineValue aria-label={name} unit="TJ" placeholder="Add figure" />,
    );
    expect(container.firstElementChild).toHaveAttribute('data-empty');
    const button = screen.getByRole('button', { name: 'Amount, heating oil Add figure' });
    expect(button).not.toHaveTextContent('TJ');
    expect(button.querySelector('svg')).toHaveAttribute('data-name', 'edit');
  });

  it('opens a field with the value on a press, and moves focus into it', async () => {
    const onEditingChange = vi.fn();
    const { container } = render(
      <InlineValue aria-label={name} value="407,6" unit="TJ" onEditingChange={onEditingChange} />,
    );
    await userEvent.click(screen.getByRole('button'));
    const input = screen.getByRole('textbox', { name });
    expect(input).toHaveValue('407,6');
    expect(input).toHaveFocus();
    expect(input).toHaveAccessibleDescription('TJ');
    expect(input).toHaveAttribute('inputmode', 'decimal');
    expect(container.firstElementChild).toHaveAttribute('data-editing');
    expect(container.firstElementChild).toHaveAttribute('data-focused');
    expect(screen.queryByRole('button')).toBeNull();
    expect(onEditingChange).toHaveBeenCalledWith(true);
  });

  it('opens from the keyboard, saves with Enter and gives focus back to the value', async () => {
    const onSave = vi.fn();
    const onValueChange = vi.fn();
    function Harness() {
      const [value, setValue] = useState('407,6');
      return (
        <InlineValue
          aria-label={name}
          value={value}
          unit="TJ"
          onValueChange={onValueChange}
          onSave={(draft) => {
            onSave(draft);
            setValue(draft);
          }}
        />
      );
    }
    render(<Harness />);
    await userEvent.tab();
    expect(screen.getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard('512{Enter}');
    expect(onValueChange).toHaveBeenLastCalledWith('512');
    expect(onSave).toHaveBeenCalledExactlyOnceWith('512');
    const button = screen.getByRole('button', { name: 'Amount, heating oil 512 TJ' });
    expect(button).toHaveFocus();
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('cancels with Escape: the typed text is dropped and nothing is saved', async () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    const onEditingChange = vi.fn();
    render(
      <InlineValue
        aria-label={name}
        value="407,6"
        unit="TJ"
        onSave={onSave}
        onCancel={onCancel}
        onEditingChange={onEditingChange}
      />,
    );
    await userEvent.click(screen.getByRole('button'));
    await userEvent.keyboard('999{Escape}');
    expect(onSave).not.toHaveBeenCalled();
    expect(onCancel).toHaveBeenCalledOnce();
    expect(onEditingChange).toHaveBeenLastCalledWith(false);
    expect(screen.getByRole('button', { name: 'Amount, heating oil 407,6 TJ' })).toHaveFocus();

    // The field opens again with the saved value, not the dropped text.
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('textbox')).toHaveValue('407,6');
  });

  it('does not save or close when focus leaves the field', async () => {
    const onSave = vi.fn();
    render(
      <>
        <InlineValue aria-label={name} value="407,6" unit="TJ" onSave={onSave} />
        <button>Save</button>
      </>,
    );
    await userEvent.click(screen.getByRole('button', { name: /Amount/ }));
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    expect(screen.getByRole('textbox').parentElement).not.toHaveAttribute('data-focused');
    expect(onSave).not.toHaveBeenCalled();
  });

  it('is opened and closed from outside through editing', async () => {
    const onEditingChange = vi.fn();
    const { rerender } = render(
      <InlineValue
        aria-label={name}
        value="407,6"
        unit="TJ"
        editing={false}
        onEditingChange={onEditingChange}
      />,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onEditingChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole('textbox')).toBeNull();

    rerender(<InlineValue aria-label={name} value="407,6" unit="TJ" editing />);
    expect(screen.getByRole('textbox')).toHaveFocus();
    rerender(<InlineValue aria-label={name} value="500" unit="TJ" editing={false} />);
    expect(screen.getByRole('button', { name: 'Amount, heating oil 500 TJ' })).toHaveFocus();
  });

  it('is a plain figure with no button when read-only', () => {
    const { container } = render(
      <InlineValue aria-label={name} value="407,6" unit="TJ" readOnly editing convert={<i />} />,
    );
    expect(container.firstElementChild).toHaveAttribute('data-readonly');
    expect(container.firstElementChild).toHaveTextContent('407,6TJ');
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(container.querySelector(`.${styles.convert}`)).toBeNull();
  });

  it('is locked when disabled', async () => {
    const onEditingChange = vi.fn();
    const { container } = render(
      <InlineValue
        aria-label={name}
        value="407,6"
        unit="TJ"
        disabled
        onEditingChange={onEditingChange}
      />,
    );
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('data-disabled');
    expect(container.firstElementChild).toHaveAttribute('data-disabled');
    await userEvent.click(button);
    expect(onEditingChange).not.toHaveBeenCalled();
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('holds the convert slot in front of the value, at rest and in the field', async () => {
    const { container } = render(
      <InlineValue
        aria-label={name}
        value="407,6"
        unit="TJ"
        convert={<button>Convert the unit</button>}
      />,
    );
    const slot = container.querySelector(`.${styles.convert}`)!;
    const convert = screen.getByRole('button', { name: 'Convert the unit' });
    expect(slot).toContainElement(convert);
    expect(
      slot.compareDocumentPosition(screen.getByRole('button', { name: /Amount/ })) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: /Amount/ }));
    expect(screen.getByRole('button', { name: 'Convert the unit' })).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });
});
