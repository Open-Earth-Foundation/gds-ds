import { render } from '@testing-library/react';
import { Backdrop } from './Backdrop';

describe('Backdrop', () => {
  it('is decoration: hidden, and each shape carries its tone and place', () => {
    const { container } = render(
      <Backdrop.Root>
        <Backdrop.Glow tone="yellow" x="20%" y="60%" />
        <Backdrop.Halo />
        <Backdrop.Rings tone="green" />
      </Backdrop.Root>,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveAttribute('aria-hidden', 'true');
    const [glow, halo, rings] = Array.from(root.children) as HTMLElement[];
    expect(glow).toHaveAttribute('data-tone', 'yellow');
    expect(glow!.style.getPropertyValue('--backdrop-x')).toBe('20%');
    expect(halo).toHaveAttribute('data-tone', 'navy');
    expect(rings!.children).toHaveLength(2);
    expect(container.querySelector('img, svg')).toBeNull();
  });
});
