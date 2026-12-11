import { render } from '@testing-library/react';
import { IconDisc } from './IconDisc';
import { CheckIcon } from '../../icons';

describe('IconDisc', () => {
  it('carries tone and size, and is hidden from assistive technology unless it is labelled', () => {
    const { container, rerender } = render(
      <IconDisc tone="green" size="md">
        <CheckIcon />
      </IconDisc>,
    );
    const disc = container.firstElementChild!;
    expect(disc).toHaveAttribute('data-tone', 'green');
    expect(disc).toHaveAttribute('data-size', 'md');
    expect(disc).toHaveAttribute('aria-hidden', 'true');
    rerender(
      <IconDisc tone="green" aria-label="Approved">
        <CheckIcon />
      </IconDisc>,
    );
    expect(container.firstElementChild).not.toHaveAttribute('aria-hidden');
  });
});
