import { render, screen } from '@testing-library/react';
import { Tag } from './Tag';
import styles from './Tag.module.css';

describe('Tag', () => {
  it('is plain text with the convention attributes and the defaults', () => {
    render(<Tag>Approved</Tag>);
    const tag = screen.getByText('Approved');
    expect(tag.tagName).toBe('SPAN');
    expect(tag).toHaveClass(styles.root!);
    expect(tag).toHaveAttribute('data-variant', 'outline');
    expect(tag).toHaveAttribute('data-on', 'default');
    expect(tag).not.toHaveAttribute('data-dot');
    expect(tag).not.toHaveAttribute('role');
    expect(tag).not.toHaveAttribute('tabindex');
  });

  it.each(['outline', 'dashed', 'subtle', 'solid', 'attention'] as const)(
    'sets data-variant for %s on both layers',
    (variant) => {
      const { rerender } = render(<Tag variant={variant}>Label</Tag>);
      const tag = screen.getByText('Label');
      expect(tag).toHaveAttribute('data-variant', variant);
      rerender(
        <Tag variant={variant} on="inverse">
          Label
        </Tag>,
      );
      expect(tag).toHaveAttribute('data-on', 'inverse');
    },
  );

  it('shows the dot when asked, hidden from assistive technology', () => {
    const { container } = render(<Tag dot>Working</Tag>);
    const dot = container.querySelector(`.${styles.dot}`)!;
    expect(dot).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('Working')).toHaveAttribute('data-dot');
  });

  it('always shows the dot on attention, and no dot otherwise', () => {
    const { container, rerender } = render(<Tag variant="attention">1 change</Tag>);
    expect(container.querySelector(`.${styles.dot}`)).not.toBeNull();
    expect(screen.getByText('1 change')).toHaveAttribute('data-dot');
    rerender(<Tag variant="solid">Public</Tag>);
    expect(container.querySelector(`.${styles.dot}`)).toBeNull();
  });

  it('keeps the label as written and passes attributes through', () => {
    render(
      <Tag className="mine" id="t1" title="Ready for report">
        Ready for report
      </Tag>,
    );
    const tag = screen.getByText('Ready for report');
    expect(tag).toHaveTextContent('Ready for report');
    expect(tag).toHaveClass('mine');
    expect(tag).toHaveAttribute('id', 't1');
  });
});
