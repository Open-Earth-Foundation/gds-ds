import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Radio, RadioGroup } from './RadioGroup';
import styles from './RadioGroup.module.css';

describe('RadioGroup', () => {
  it('selects one option at a time', async () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup label="Reporting basis" defaultValue="gpc" onValueChange={onValueChange}>
        <Radio value="gpc">GPC BASIC</Radio>
        <Radio value="basic-plus">GPC BASIC+</Radio>
      </RadioGroup>,
    );
    expect(screen.getByRole('radiogroup', { name: 'Reporting basis' })).toBeInTheDocument();
    const [a, b] = screen.getAllByRole('radio');
    expect(a).toHaveAttribute('data-checked');
    await userEvent.click(screen.getByText('GPC BASIC+'));
    expect(b).toHaveAttribute('data-checked');
    expect(a).toHaveAttribute('data-unchecked');
    expect(onValueChange).toHaveBeenCalledWith('basic-plus', expect.anything());
  });

  it('names the group from a label that is not a string, and each option from its text', () => {
    render(
      <RadioGroup label={<em>Reporting basis</em>} defaultValue="gpc">
        <Radio value="gpc">GPC BASIC</Radio>
        <Radio value="basic-plus">GPC BASIC+</Radio>
      </RadioGroup>,
    );
    expect(screen.getByRole('radiogroup', { name: 'Reporting basis' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'GPC BASIC' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'GPC BASIC+' })).toBeInTheDocument();
  });

  it('sits on the default layer unless told otherwise', () => {
    const { rerender } = render(
      <RadioGroup label="Reporting basis">
        <Radio value="gpc">GPC BASIC</Radio>
      </RadioGroup>,
    );
    const group = screen.getByRole('radiogroup');
    expect(group).toHaveClass(styles.root!);
    expect(group).toHaveAttribute('data-on', 'default');
    rerender(
      <RadioGroup label="Reporting basis" on="inverse">
        <Radio value="gpc">GPC BASIC</Radio>
      </RadioGroup>,
    );
    expect(group).toHaveAttribute('data-on', 'inverse');
  });

  it('moves the choice with the arrow keys', async () => {
    render(
      <RadioGroup label="Reporting basis" defaultValue="gpc">
        <Radio value="gpc">GPC BASIC</Radio>
        <Radio value="basic-plus">GPC BASIC+</Radio>
      </RadioGroup>,
    );
    const [a, b] = screen.getAllByRole('radio');
    await userEvent.tab();
    expect(a).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(b).toHaveFocus();
    expect(b).toHaveAttribute('data-checked');
    expect(a).toHaveAttribute('data-unchecked');
  });

  it('does not choose a disabled option', async () => {
    render(
      <RadioGroup label="Reporting basis" defaultValue="gpc">
        <Radio value="gpc">GPC BASIC</Radio>
        <Radio value="custom" disabled>
          Custom
        </Radio>
      </RadioGroup>,
    );
    const custom = screen.getByRole('radio', { name: 'Custom' });
    await userEvent.click(screen.getByText('Custom'));
    expect(custom).toHaveAttribute('data-disabled');
    expect(custom).toHaveAttribute('data-unchecked');
  });
});
