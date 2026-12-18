import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FieldRow } from './FieldRow';
import styles from './FieldRow.module.css';

describe('FieldRow', () => {
  it('is a group named by its title, with the default state', () => {
    render(<FieldRow title="Contributes to energy access">Yes</FieldRow>);
    const row = screen.getByRole('group', { name: 'Contributes to energy access' });
    expect(row.tagName).toBe('DIV');
    expect(row).toHaveClass(styles.root!);
    expect(row).toHaveAttribute('data-state', 'default');
    expect(row).not.toHaveAttribute('aria-describedby');
    expect(screen.getByText('Yes')).toHaveClass(styles.value!);
  });

  it('is described by the note when there is one', () => {
    render(
      <FieldRow title="Heating oil" note="Your inventory does not split this out.">
        30.200
      </FieldRow>,
    );
    const row = screen.getByRole('group', { name: 'Heating oil' });
    expect(row).toHaveAccessibleDescription('Your inventory does not split this out.');
    expect(screen.getByText('Your inventory does not split this out.')).toHaveClass(styles.note!);
  });

  it('leaves the note, the actions and the status out when they are not given', () => {
    const { container } = render(<FieldRow title="Area">187 km²</FieldRow>);
    expect(container.querySelector(`.${styles.note}`)).toBeNull();
    expect(container.querySelector(`.${styles.actions}`)).toBeNull();
    expect(container.querySelector(`.${styles.status}`)).toBeNull();
  });

  it.each(['default', 'editing', 'saved', 'missing-value', 'read-only'] as const)(
    'sets data-state for %s',
    (state) => {
      render(
        <FieldRow title="Area" state={state}>
          187 km²
        </FieldRow>,
      );
      expect(screen.getByRole('group', { name: 'Area' })).toHaveAttribute('data-state', state);
    },
  );

  it('puts the actions after the value and the status after both', () => {
    render(
      <FieldRow
        title="Area"
        state="editing"
        actions={<button type="button">Save</button>}
        status={<span>Saved</span>}
      >
        <input aria-label="Area" defaultValue="187" />
      </FieldRow>,
    );
    const row = screen.getByRole('group', { name: 'Area' });
    const body = row.querySelector(`.${styles.body}`)!;
    const status = row.querySelector(`.${styles.status}`)!;
    expect(body.children[0]).toHaveClass(styles.value!);
    expect(body.children[1]).toHaveClass(styles.actions!);
    expect(body.children[1]).toContainElement(screen.getByRole('button', { name: 'Save' }));
    expect(body.nextElementSibling).toBe(status);
    expect(status).toHaveTextContent('Saved');
  });

  it('builds the title and note ids from its id, so a control can point at them', () => {
    render(
      <FieldRow id="area" title="Area" note="From the 2026 estimate">
        <input aria-labelledby="area-title" aria-describedby="area-note" />
      </FieldRow>,
    );
    expect(screen.getByRole('group', { name: 'Area' })).toHaveAttribute('id', 'area');
    const input = screen.getByRole('textbox', { name: 'Area' });
    expect(input).toHaveAccessibleDescription('From the 2026 estimate');
  });

  it('keeps the tab order of the page: the control, then the actions', async () => {
    render(
      <FieldRow
        title="Area"
        state="editing"
        actions={
          <>
            <button type="button">Save</button>
            <button type="button">Cancel</button>
          </>
        }
      >
        <input aria-label="Area" />
      </FieldRow>,
    );
    await userEvent.tab();
    expect(screen.getByRole('textbox', { name: 'Area' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();
  });

  it('passes other attributes and a class to the root', () => {
    render(
      <FieldRow title="Area" className="mine" data-testid="row">
        187 km²
      </FieldRow>,
    );
    const row = screen.getByTestId('row');
    expect(row).toHaveClass(styles.root!, 'mine');
  });
});
