import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SelectableSectionCard } from './SelectableSectionCard';
import styles from './SelectableSectionCard.module.css';

const rows = (
  <>
    <SelectableSectionCard.SubRow name="On-road" value="398.700" />
    <SelectableSectionCard.SubRow name="Rail" value="21.400" />
  </>
);
const card = (props: Partial<Parameters<typeof SelectableSectionCard>[0]> = {}) => (
  <SelectableSectionCard
    title="Transportation"
    meta="5 sub-sectors"
    value="465.600"
    unit="tCO₂e"
    {...props}
  >
    {rows}
  </SelectableSectionCard>
);

describe('SelectableSectionCard', () => {
  it('has two controls side by side: a checkbox named by the title and a button that opens', () => {
    const { container } = render(card());
    const root = container.firstElementChild!;
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-on', 'default');
    expect(root).toHaveAttribute('data-available');
    expect(root).not.toHaveAttribute('data-selected');
    expect(root).toHaveAttribute('data-closed');
    const checkbox = screen.getByRole('checkbox', { name: 'Transportation' });
    const trigger = screen.getByRole('button', { name: /Transportation/ });
    expect(trigger).toHaveAccessibleName('Transportation 5 sub-sectors 465.600 tCO₂e');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).not.toContainElement(checkbox);
    expect(checkbox.closest('label')).not.toContainElement(trigger);
  });

  it('selects from the checkbox without opening', async () => {
    const onSelectedChange = vi.fn();
    const onOpenChange = vi.fn();
    const { container } = render(card({ onSelectedChange, onOpenChange }));
    await userEvent.click(screen.getByRole('checkbox'));
    expect(onSelectedChange).toHaveBeenCalledWith(true);
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(container.firstElementChild).toHaveAttribute('data-selected');
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(screen.getByRole('checkbox'));
    expect(onSelectedChange).toHaveBeenLastCalledWith(false);
    expect(container.firstElementChild).not.toHaveAttribute('data-selected');
  });

  it('opens from the rest of the head without selecting', async () => {
    const onSelectedChange = vi.fn();
    const { container } = render(card({ onSelectedChange }));
    const trigger = screen.getByRole('button');
    await userEvent.click(screen.getByText('465.600'));
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('data-panel-open');
    expect(container.firstElementChild).toHaveAttribute('data-open');
    expect(onSelectedChange).not.toHaveBeenCalled();
    expect(screen.getByText('On-road')).toBeVisible();
  });

  it('shows the sub-rows as terms and values', () => {
    const { container } = render(card({ defaultOpen: true }));
    expect(container.querySelector('dl')).toHaveClass(styles.body!);
    const terms = screen.getAllByRole('term');
    const values = screen.getAllByRole('definition');
    expect(terms.map((t) => t.textContent)).toEqual(['On-road', 'Rail']);
    expect(values.map((v) => v.textContent)).toEqual(['398.700', '21.400']);
    expect(terms[0]!.parentElement).toHaveClass(styles.subRow!);
  });

  it('works from the keyboard: Space selects, Enter opens', async () => {
    render(card());
    await userEvent.tab();
    expect(screen.getByRole('checkbox')).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'true');
    await userEvent.tab();
    expect(screen.getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
  });

  it('follows selected and open when controlled', async () => {
    const onSelectedChange = vi.fn();
    const { container } = render(card({ selected: true, open: true, onSelectedChange }));
    const root = container.firstElementChild!;
    expect(root).toHaveAttribute('data-selected');
    expect(root).toHaveAttribute('data-open');
    await userEvent.click(screen.getByRole('checkbox'));
    expect(onSelectedChange).toHaveBeenCalledWith(false);
    expect(root).toHaveAttribute('data-selected');
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'true');
  });

  it('starts selected with defaultSelected', () => {
    const { container } = render(card({ defaultSelected: true }));
    expect(container.firstElementChild).toHaveAttribute('data-selected');
  });

  it('sits on the inverse layer when told, and tells the checkbox', () => {
    const { container } = render(card({ on: 'inverse' }));
    expect(container.firstElementChild).toHaveAttribute('data-on', 'inverse');
    expect(screen.getByRole('checkbox').closest('label')).toHaveAttribute('data-on', 'inverse');
  });

  it('leaves out the meta line and the figure when they are not given', () => {
    const { container } = render(
      <SelectableSectionCard title="Transportation">{rows}</SelectableSectionCard>,
    );
    expect(container.querySelector(`.${styles.meta}`)).toBeNull();
    expect(container.querySelector(`.${styles.value}`)).toBeNull();
  });

  describe('not available', () => {
    const unavailable = (props: Partial<Parameters<typeof SelectableSectionCard>[0]> = {}) =>
      card({
        title: 'IPPU',
        meta: 'Optional under GCoM requirements.',
        available: false,
        notReportedValue: 'Not estimated (NE)',
        ...props,
      });

    it('disables the checkbox and gives the reason as its description', () => {
      const { container } = render(unavailable());
      const root = container.firstElementChild!;
      expect(root).not.toHaveAttribute('data-available');
      const checkbox = screen.getByRole('checkbox', { name: 'IPPU' });
      expect(checkbox).toHaveAttribute('aria-disabled', 'true');
      expect(checkbox).toHaveAttribute('data-disabled');
      expect(checkbox).toHaveAccessibleDescription(
        'Not estimated (NE) Optional under GCoM requirements.',
      );
    });

    it('cannot be selected, by the user or by the application', async () => {
      const onSelectedChange = vi.fn();
      const { container } = render(unavailable({ selected: true, onSelectedChange }));
      expect(container.firstElementChild).not.toHaveAttribute('data-selected');
      expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'false');
      await userEvent.click(screen.getByRole('checkbox'));
      expect(onSelectedChange).not.toHaveBeenCalled();
    });

    it('has nothing to open: no button, no figure, no body', () => {
      render(unavailable({ defaultOpen: true }));
      expect(screen.queryByRole('button')).toBeNull();
      expect(screen.queryByText('465.600')).toBeNull();
      expect(screen.queryByText('On-road')).toBeNull();
      expect(screen.getByText('Not estimated (NE)')).toBeVisible();
    });
  });
});
