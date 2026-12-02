import { render, screen } from '@testing-library/react';
import { StatusNode } from './StatusNode';
import styles from './StatusNode.module.css';

describe('StatusNode', () => {
  it('carries tone, state and size, and keeps the caption as text', () => {
    const { container } = render(
      <StatusNode tone="green" state="highlight" caption="Approved">
        2026
      </StatusNode>,
    );
    const node = container.firstElementChild!;
    expect(node).toHaveAttribute('data-tone', 'green');
    expect(node).toHaveAttribute('data-state', 'highlight');
    expect(node).toHaveAttribute('data-size', 'md');
    expect(screen.getByText('2026')).toHaveClass(styles.value!);
    expect(screen.getByText('Approved')).toHaveClass(styles.caption!);
  });
  it('puts the caption under a small node, and under any node when asked', () => {
    render(
      <>
        <StatusNode size="sm" caption="Approved">
          2026
        </StatusNode>
        <StatusNode caption="Ready for report" captionPlacement="below">
          2027
        </StatusNode>
      </>,
    );
    expect(screen.getByText('Approved')).toHaveClass(styles.below!);
    expect(screen.getByText('Ready for report')).toHaveClass(styles.below!);
  });
});
