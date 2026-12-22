import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { On } from '../../on';
import { Tabs } from './Tabs';
import styles from './Tabs.module.css';

const Example = ({ on }: { on?: On }) => (
  <Tabs.Root defaultValue="stationary" on={on}>
    <Tabs.List aria-label="Sectors">
      <Tabs.Tab value="stationary" count={12}>
        Stationary energy
      </Tabs.Tab>
      <Tabs.Tab value="transport">Transport</Tabs.Tab>
      <Tabs.Tab value="afolu" disabled>
        AFOLU
      </Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel value="stationary">Stationary panel</Tabs.Panel>
    <Tabs.Panel value="transport">Transport panel</Tabs.Panel>
    <Tabs.Panel value="afolu">AFOLU panel</Tabs.Panel>
  </Tabs.Root>
);

describe('Tabs', () => {
  it('shows the panel of the active tab and switches on click', async () => {
    render(<Example />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs[0]).toHaveAttribute('data-active');
    expect(screen.getByText('Stationary panel')).toBeVisible();
    await userEvent.click(screen.getByRole('tab', { name: /Transport/ }));
    expect(tabs[1]).toHaveAttribute('data-active');
    expect(screen.getByText('Transport panel')).toBeVisible();
    expect(screen.queryByText('Stationary panel')).not.toBeInTheDocument();
  });

  it('is a named tablist of tabs with a panel', () => {
    render(<Example />);
    const list = screen.getByRole('tablist', { name: 'Sectors' });
    expect(list).toHaveClass(styles.list!);
    const selected = screen.getByRole('tab', { name: 'Stationary energy 12' });
    expect(selected).toHaveClass(styles.tab!);
    expect(selected).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Transport' })).toHaveAttribute(
      'aria-selected',
      'false',
    );
    expect(screen.getByRole('tabpanel')).toHaveClass(styles.panel!);
  });

  it('says which layer it sits on: default unless told', () => {
    const { container, rerender } = render(<Example />);
    const root = container.querySelector(`.${styles.root}`)!;
    expect(root).toHaveAttribute('data-on', 'default');
    rerender(<Example on="inverse" />);
    expect(root).toHaveAttribute('data-on', 'inverse');
  });

  it('is one tab stop; the arrow keys move between tabs and Enter selects', async () => {
    render(<Example />);
    await userEvent.tab();
    expect(screen.getByRole('tab', { name: /Stationary/ })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    const transport = screen.getByRole('tab', { name: 'Transport' });
    expect(transport).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(transport).toHaveAttribute('data-active');
    expect(screen.getByText('Transport panel')).toBeVisible();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { name: /Stationary/ })).toHaveFocus();
  });

  it('does not select a disabled tab', async () => {
    render(<Example />);
    const disabled = screen.getByRole('tab', { name: 'AFOLU' });
    expect(disabled).toHaveAttribute('data-disabled');
    await userEvent.click(disabled);
    expect(disabled).not.toHaveAttribute('data-active');
    expect(screen.getByText('Stationary panel')).toBeVisible();
  });
});
