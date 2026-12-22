import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { PeriodSwitch } from './PeriodSwitch';
import styles from './PeriodSwitch.module.css';

type Year = '2025' | '2026' | '2027';

const Example = ({ disabled2027 = false }: { disabled2027?: boolean }) => {
  const [year, setYear] = useState<Year>('2025');
  return (
    <>
      <PeriodSwitch value={year} onValueChange={setYear} aria-label="Year">
        <PeriodSwitch.Option value="2025">2025</PeriodSwitch.Option>
        <PeriodSwitch.Option value="2026">2026</PeriodSwitch.Option>
        <PeriodSwitch.Option value="2027" disabled={disabled2027}>
          2027
        </PeriodSwitch.Option>
      </PeriodSwitch>
      <p>Showing {year}</p>
    </>
  );
};

describe('PeriodSwitch', () => {
  it('is a named group with the selected period pressed', () => {
    render(<Example />);
    const group = screen.getByRole('group', { name: 'Year' });
    expect(group).toHaveClass(styles.root!);
    const selected = screen.getByRole('button', { name: '2025' });
    expect(selected).toHaveClass(styles.option!);
    expect(selected).toHaveAttribute('aria-pressed', 'true');
    expect(selected).toHaveAttribute('data-pressed');
    expect(screen.getByRole('button', { name: '2026' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: '2026' })).not.toHaveAttribute('data-pressed');
  });

  it('selects another period on click', async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: '2026' }));
    expect(screen.getByRole('button', { name: '2026' })).toHaveAttribute('data-pressed');
    expect(screen.getByRole('button', { name: '2025' })).not.toHaveAttribute('data-pressed');
    expect(screen.getByText('Showing 2026')).toBeInTheDocument();
  });

  it('always has one period selected: pressing the selected one keeps it', async () => {
    const onValueChange = vi.fn();
    render(
      <PeriodSwitch defaultValue="2025" onValueChange={onValueChange} aria-label="Year">
        <PeriodSwitch.Option value="2025">2025</PeriodSwitch.Option>
        <PeriodSwitch.Option value="2026">2026</PeriodSwitch.Option>
      </PeriodSwitch>,
    );
    await userEvent.click(screen.getByRole('button', { name: '2025' }));
    expect(screen.getByRole('button', { name: '2025' })).toHaveAttribute('data-pressed');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('keeps the selection itself when it gets a defaultValue', async () => {
    const onValueChange = vi.fn();
    render(
      <PeriodSwitch defaultValue="2025" onValueChange={onValueChange} aria-label="Year">
        <PeriodSwitch.Option value="2025">2025</PeriodSwitch.Option>
        <PeriodSwitch.Option value="2026">2026</PeriodSwitch.Option>
      </PeriodSwitch>,
    );
    await userEvent.click(screen.getByRole('button', { name: '2026' }));
    expect(screen.getByRole('button', { name: '2026' })).toHaveAttribute('data-pressed');
    expect(screen.getByRole('button', { name: '2025' })).not.toHaveAttribute('data-pressed');
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('2026');
  });

  it('is one tab stop; the arrow keys move and Enter or Space selects', async () => {
    render(<Example />);
    await userEvent.tab();
    expect(screen.getByRole('button', { name: '2025' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: '2026' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByText('Showing 2026')).toBeInTheDocument();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: '2027' })).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(screen.getByText('Showing 2027')).toBeInTheDocument();
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(screen.getByRole('button', { name: '2025' })).toHaveFocus();
    await userEvent.tab();
    expect(document.body).toHaveFocus();
  });

  it('does not select a disabled period', async () => {
    render(<Example disabled2027 />);
    const option = screen.getByRole('button', { name: '2027' });
    expect(option).toHaveAttribute('data-disabled');
    await userEvent.click(option);
    expect(screen.getByText('Showing 2025')).toBeInTheDocument();
  });

  it('takes any number of options', () => {
    render(
      <PeriodSwitch defaultValue="2030" aria-label="Year">
        {['2026', '2027', '2028', '2029', '2030'].map((year) => (
          <PeriodSwitch.Option key={year} value={year}>
            {year}
          </PeriodSwitch.Option>
        ))}
      </PeriodSwitch>,
    );
    expect(screen.getAllByRole('button')).toHaveLength(5);
    expect(screen.getByRole('button', { name: '2030' })).toHaveAttribute('data-pressed');
  });
});
