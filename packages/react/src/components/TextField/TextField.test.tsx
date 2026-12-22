import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TextField } from './TextField';
import styles from './TextField.module.css';

describe('TextField', () => {
  it('labels the input and shows the description', () => {
    render(<TextField label="City" description="As registered with GCoM" placeholder="Salvador" />);
    const input = screen.getByRole('textbox', { name: 'City' });
    expect(input).toBeInTheDocument();
    expect(screen.getByText('As registered with GCoM')).toBeInTheDocument();
    expect(input).toHaveAccessibleDescription('As registered with GCoM');
  });

  it('marks the field invalid when an error is given', () => {
    const { container } = render(<TextField label="Population" error="Enter a whole number" />);
    expect(container.querySelector(`.${styles.root}`)).toHaveAttribute('data-invalid');
    expect(screen.getByText('Enter a whole number')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('shows the error instead of the description', () => {
    render(<TextField label="Population" description="Latest census" error="Enter a number" />);
    expect(screen.queryByText('Latest census')).toBeNull();
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Enter a number');
  });

  it('propagates disabled to the input', async () => {
    const { container } = render(<TextField label="City" disabled />);
    const input = screen.getByRole('textbox');
    expect(input).toBeDisabled();
    expect(container.querySelector(`.${styles.root}`)).toHaveAttribute('data-disabled');
    await userEvent.type(input, 'x');
    expect(input).toHaveValue('');
  });

  it('sets the layer as a data attribute, default first', () => {
    const { container, rerender } = render(<TextField label="City" />);
    const root = container.querySelector(`.${styles.root}`);
    expect(root).toHaveAttribute('data-on', 'default');
    rerender(<TextField label="City" on="inverse" />);
    expect(root).toHaveAttribute('data-on', 'inverse');
  });

  it('marks the field focused and filled from the keyboard', async () => {
    const { container } = render(<TextField label="City" />);
    const root = container.querySelector(`.${styles.root}`);
    expect(root).not.toHaveAttribute('data-focused');
    await userEvent.tab();
    expect(screen.getByRole('textbox')).toHaveFocus();
    expect(root).toHaveAttribute('data-focused');
    await userEvent.keyboard('Salvador');
    expect(screen.getByRole('textbox')).toHaveValue('Salvador');
    expect(root).toHaveAttribute('data-filled');
    await userEvent.tab();
    expect(root).not.toHaveAttribute('data-focused');
  });

  it('puts the link slot in the label row, before the input in the tab order', async () => {
    const { container } = render(
      <TextField label="Password" type="password" link={<a href="/reset">Forgot password?</a>} />,
    );
    const link = screen.getByRole('link', { name: 'Forgot password?' });
    expect(container.querySelector(`.${styles.labelRow}`)).toContainElement(link);
    await userEvent.tab();
    expect(link).toHaveFocus();
    await userEvent.tab();
    expect(container.querySelector('input')).toHaveFocus();
  });

  it('keeps a hidden label as the name and leaves the link out', () => {
    const { container } = render(
      <TextField label="Search cities" hideLabel link={<a href="/help">Help</a>} />,
    );
    expect(screen.getByRole('textbox', { name: 'Search cities' })).toBeInTheDocument();
    expect(container.querySelector(`.${styles.labelRow}`)).toHaveAttribute('data-hidden');
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says required in words and on the input', () => {
    render(<TextField label="City" required />);
    const input = screen.getByRole('textbox', { name: 'City required' });
    expect(input).toBeRequired();
  });

  it('shows a suffix after the input', () => {
    const { container } = render(<TextField label="Scope 2 emissions" suffix="tCO₂e" />);
    const control = container.querySelector(`.${styles.control}`)!;
    expect(control.lastElementChild).toHaveClass(styles.suffix!);
    expect(control.lastElementChild).toHaveTextContent('tCO₂e');
  });
});
