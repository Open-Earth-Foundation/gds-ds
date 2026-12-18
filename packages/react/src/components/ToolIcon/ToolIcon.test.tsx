import { render, screen } from '@testing-library/react';
import { tools } from '@open-earth-foundation/gds-tokens';
import { ToolIcon } from './ToolIcon';
import styles from './ToolIcon.module.css';

describe('ToolIcon', () => {
  it('has a drawing for every tool', () => {
    for (const tool of tools) {
      const { container, unmount } = render(<ToolIcon tool={tool} />);
      expect(container.querySelector('svg')!.childElementCount).toBeGreaterThan(0);
      unmount();
    }
  });

  it('carries the convention attributes and leaves the stroke width to the stylesheet', () => {
    const { container } = render(<ToolIcon tool="report" tone="light" size="sm" />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveClass(styles.root!);
    expect(svg).toHaveAttribute('data-tool', 'report');
    expect(svg).toHaveAttribute('data-tone', 'light');
    expect(svg).toHaveAttribute('data-size', 'sm');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('[stroke-width]')).toBeNull();
  });

  it('is an image with a name when it has a label', () => {
    render(<ToolIcon tool="plan" label="Plan" />);
    expect(screen.getByRole('img', { name: 'Plan' })).toBeInTheDocument();
  });
});
