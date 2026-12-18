import { render, screen } from '@testing-library/react';
import { RequirementItem } from './RequirementItem';
import styles from './RequirementItem.module.css';

const item = { title: 'GHG inventory', status: 'met' } as const;

describe('RequirementItem', () => {
  it('renders a div with the status, the status icon and the title', () => {
    const { container } = render(<RequirementItem {...item} />);
    const root = container.firstElementChild!;
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-status', 'met');
    expect(screen.getByText('GHG inventory')).toHaveClass(styles.title!);
    expect(screen.getByRole('img', { name: 'Met' })).toHaveClass(styles.icon!);
  });

  it.each([
    ['met', 'complete', 'Met'],
    ['pending', 'in-progress', 'Pending'],
    ['not-reported', 'not-started', 'Not reported'],
  ] as const)('draws %s as the %s icon, named %s', (status, icon, name) => {
    const { container } = render(<RequirementItem title="Target" status={status} />);
    expect(container.firstElementChild).toHaveAttribute('data-status', status);
    expect(screen.getByRole('img', { name })).toHaveAttribute('data-status', icon);
  });

  it('takes the name of the icon from statusLabel', () => {
    const { container, rerender } = render(<RequirementItem {...item} statusLabel="Erfüllt" />);
    expect(screen.getByRole('img', { name: 'Erfüllt' })).toBeInTheDocument();
    rerender(<RequirementItem {...item} statusLabel="" />);
    expect(screen.queryByRole('img')).toBeNull();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows meta, link and tag only when they are given', () => {
    const { container, rerender } = render(<RequirementItem {...item} />);
    expect(container.querySelector(`.${styles.meta}`)).toBeNull();
    expect(container.querySelector(`.${styles.link}`)).toBeNull();
    expect(container.querySelector(`.${styles.tag}`)).toBeNull();
    rerender(
      <RequirementItem
        {...item}
        meta="Reported 12 May 2027"
        link={<a href="/mitigation">Met in Mitigation</a>}
        tag={<span>New this year</span>}
      />,
    );
    expect(screen.getByText('Reported 12 May 2027')).toHaveClass(styles.meta!);
    expect(screen.getByRole('link', { name: 'Met in Mitigation' }).parentElement).toHaveClass(
      styles.link!,
    );
    expect(screen.getByText('New this year').parentElement).toHaveClass(styles.tag!);
  });

  it('reads in order: title, meta, link, tag', () => {
    const { container } = render(
      <RequirementItem
        {...item}
        meta="Reported"
        link={<a href="/mitigation">Open</a>}
        tag={<span>New</span>}
      />,
    );
    expect(container.textContent).toBe('GHG inventoryReportedOpenNew');
  });

  it('keeps the link in the tab order', () => {
    render(<RequirementItem {...item} link={<a href="/mitigation">Met in Mitigation</a>} />);
    expect(screen.getByRole('link', { name: 'Met in Mitigation' }).tabIndex).toBe(0);
  });

  it('passes other attributes and a class to the root', () => {
    const { container } = render(<RequirementItem {...item} className="mine" id="req-1" />);
    expect(container.firstElementChild).toHaveClass(styles.root!, 'mine');
    expect(container.firstElementChild).toHaveAttribute('id', 'req-1');
  });
});
