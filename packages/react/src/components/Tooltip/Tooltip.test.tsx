import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tooltip, TooltipProvider } from './Tooltip';
import type { TooltipProps } from './Tooltip';
import styles from './Tooltip.module.css';

const TEXT = 'Scope 2 uses the 2024 national grid factor';

function open(props: Partial<TooltipProps> = {}) {
  render(
    <TooltipProvider delay={0}>
      <Tooltip content={TEXT} {...props}>
        <button type="button">Grid factor</button>
      </Tooltip>
    </TooltipProvider>,
  );
  return userEvent.tab();
}

describe('Tooltip', () => {
  it('shows the content on focus and marks the trigger', async () => {
    await open();
    const popup = await screen.findByText(TEXT);
    expect(popup).toHaveClass(styles.root!);
    expect(popup).toHaveAttribute('data-open');
    expect(screen.getByRole('button', { name: 'Grid factor' })).toHaveAttribute('data-popup-open');
  });

  it('is closed until the trigger has focus, and closes on Escape', async () => {
    render(
      <TooltipProvider delay={0}>
        <Tooltip content={TEXT}>
          <button type="button">Grid factor</button>
        </Tooltip>
      </TooltipProvider>,
    );
    expect(screen.queryByText(TEXT)).toBeNull();
    await userEvent.tab();
    expect(await screen.findByText(TEXT)).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('button')).not.toHaveAttribute('data-popup-open');
  });

  it('has a caret that is hidden from assistive technology', async () => {
    await open();
    const popup = await screen.findByText(TEXT);
    const caret = popup.querySelector(`.${styles.caret}`)!;
    expect(caret).toHaveAttribute('aria-hidden', 'true');
    expect(caret).toHaveAttribute('data-side');
  });

  it('puts the bubble above the trigger, at its start, by default', async () => {
    await open();
    const popup = await screen.findByText(TEXT);
    expect(popup).toHaveAttribute('data-side', 'top');
    expect(popup).toHaveAttribute('data-align', 'start');
  });

  it.each([
    ['top-start', 'bottom', 'start'],
    ['top-end', 'bottom', 'end'],
    ['bottom-start', 'top', 'start'],
    ['bottom-end', 'top', 'end'],
  ] as const)('maps caret %s to side %s and align %s', async (caret, side, align) => {
    await open({ caret });
    const popup = await screen.findByText(TEXT);
    expect(popup).toHaveAttribute('data-side', side);
    expect(popup).toHaveAttribute('data-align', align);
  });

  it('still takes the deprecated side, centred', async () => {
    await open({ side: 'top' });
    const popup = await screen.findByText(TEXT);
    expect(popup).toHaveAttribute('data-side', 'top');
    expect(popup).toHaveAttribute('data-align', 'center');
  });
});
