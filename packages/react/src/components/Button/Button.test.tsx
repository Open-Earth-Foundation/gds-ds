import { Menu } from '@base-ui/react/menu';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';
import styles from './Button.module.css';

describe('Button', () => {
  it('renders a native button with the convention attributes', () => {
    render(
      <Button variant="secondary" size="sm">
        Save
      </Button>,
    );
    const b = screen.getByRole('button', { name: 'Save' });
    expect(b.tagName).toBe('BUTTON');
    expect(b).toHaveClass(styles.root!);
    expect(b).toHaveAttribute('data-variant', 'secondary');
    expect(b).toHaveAttribute('data-size', 'sm');
    expect(b).toHaveAttribute('data-on', 'default');
  });

  it('is primary, medium and on the default layer by default', () => {
    render(<Button>Continue</Button>);
    const b = screen.getByRole('button', { name: 'Continue' });
    expect(b).toHaveAttribute('data-variant', 'primary');
    expect(b).toHaveAttribute('data-size', 'md');
    expect(b).not.toHaveAttribute('data-dropdown');
    expect(b).not.toHaveAttribute('data-icon-only');
  });

  it.each(['action', 'primary', 'secondary', 'tertiary', 'destructive'] as const)(
    'sets the %s variant',
    (variant) => {
      render(<Button variant={variant}>Go</Button>);
      expect(screen.getByRole('button', { name: 'Go' })).toHaveAttribute('data-variant', variant);
    },
  );

  it('says which layer it sits on', () => {
    render(<Button on="inverse">Continue</Button>);
    expect(screen.getByRole('button', { name: 'Continue' })).toHaveAttribute('data-on', 'inverse');
  });

  it('keeps the deprecated ghost variant working as tertiary', () => {
    render(<Button variant="ghost">More</Button>);
    expect(screen.getByRole('button', { name: 'More' })).toHaveAttribute(
      'data-variant',
      'tertiary',
    );
  });

  it('draws the arrow after or before the label, hidden from the name', () => {
    const { rerender } = render(<Button arrow="right">Next</Button>);
    const b = screen.getByRole('button', { name: 'Next' });
    expect(b.lastElementChild!.querySelector('svg')).toHaveAttribute('data-name', 'arrow-right');
    expect(b.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    rerender(<Button arrow="left">Back</Button>);
    expect(
      screen.getByRole('button', { name: 'Back' }).firstElementChild!.querySelector('svg'),
    ).toHaveAttribute('data-name', 'arrow-left');
  });

  it('puts icons in the start and end slots', () => {
    render(
      <Button iconStart={<svg data-testid="start" />} iconEnd={<svg data-testid="end" />}>
        Add
      </Button>,
    );
    const b = screen.getByRole('button', { name: 'Add' });
    expect(b.firstElementChild).toContainElement(screen.getByTestId('start'));
    expect(b.lastElementChild).toContainElement(screen.getByTestId('end'));
    expect(b.querySelector(`.${styles.label}`)).toHaveTextContent('Add');
  });

  it('carries a chevron as a dropdown, in place of the end icon', () => {
    render(
      <Button dropdown arrow="right">
        Export
      </Button>,
    );
    const b = screen.getByRole('button', { name: 'Export' });
    expect(b).toHaveAttribute('data-dropdown');
    expect(b.querySelectorAll('svg')).toHaveLength(1);
    expect(b.querySelector(`.${styles.chevron} svg`)).toHaveAttribute('data-name', 'chevron-down');
  });

  it('works as the trigger of a Base UI menu and takes its open state', async () => {
    render(
      <Menu.Root>
        <Menu.Trigger render={<Button dropdown variant="secondary" />}>Export</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>CSV</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    );
    const b = screen.getByRole('button', { name: 'Export' });
    expect(b).toHaveClass(styles.root!);
    expect(b).toHaveAttribute('aria-expanded', 'false');
    expect(b).not.toHaveAttribute('data-popup-open');
    b.focus();
    await userEvent.keyboard('{Enter}');
    expect(b).toHaveAttribute('aria-expanded', 'true');
    expect(b).toHaveAttribute('data-popup-open');
    expect(await screen.findByRole('menuitem', { name: 'CSV' })).toBeInTheDocument();
  });

  it('exposes disabled through data-disabled and blocks clicks', async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    const b = screen.getByRole('button', { name: 'Save' });
    expect(b).toBeDisabled();
    expect(b).toHaveAttribute('data-disabled');
    await userEvent.click(b);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('is pressed with Enter and Space from the keyboard', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('renders as a link through the render prop', () => {
    render(
      <Button nativeButton={false} render={<a href="/report" />} variant="tertiary">
        Open the report
      </Button>,
    );
    const a = screen.getByRole('button', { name: 'Open the report' });
    expect(a.tagName).toBe('A');
    expect(a).toHaveAttribute('href', '/report');
    expect(a).toHaveAttribute('data-variant', 'tertiary');
  });

  it('keeps the deprecated icon-only shape and its accessible name', () => {
    render(
      <Button iconOnly aria-label="Close">
        <svg />
      </Button>,
    );
    expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('data-icon-only');
  });
});
