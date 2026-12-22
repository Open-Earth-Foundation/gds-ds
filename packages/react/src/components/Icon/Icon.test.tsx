import { render, screen } from '@testing-library/react';
import { Icon, iconNames } from './Icon';
import styles from './Icon.module.css';

describe('Icon', () => {
  it('has the 19 drawings of the Figma component', () => {
    expect(iconNames).toHaveLength(19);
    expect(iconNames).toContain('arrow-right');
    expect(iconNames).toContain('circle-dashed');
  });

  it('is decoration by default and carries the convention attributes', () => {
    const { container } = render(<Icon name="check" size="sm" />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveClass(styles.root!);
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('data-name', 'check');
    expect(svg).toHaveAttribute('data-size', 'sm');
    expect(svg).toHaveAttribute('stroke', 'currentColor');
    expect(svg.querySelector('path')).not.toHaveAttribute('stroke');
  });

  it('is an image with a name when it has a label', () => {
    render(<Icon name="close" label="Close" />);
    expect(screen.getByRole('img', { name: 'Close' })).not.toHaveAttribute('aria-hidden');
  });

  it('every drawing renders', () => {
    for (const name of iconNames) {
      const { container, unmount } = render(<Icon name={name} />);
      expect(container.querySelector('svg')!.childElementCount).toBeGreaterThan(0);
      unmount();
    }
  });
});
