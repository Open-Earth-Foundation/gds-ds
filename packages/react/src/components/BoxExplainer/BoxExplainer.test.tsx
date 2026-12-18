import { render, screen, within } from '@testing-library/react';
import { BoxExplainer } from './BoxExplainer';
import styles from './BoxExplainer.module.css';

describe('BoxExplainer', () => {
  it('renders a card with every part, in reading order', () => {
    const { container } = render(
      <BoxExplainer
        eyebrow="Since inventory 2025"
        tag={<span>Ready for report</span>}
        title="Tonnes CO₂e a year"
        value="−43.000"
        unit="tCO₂e"
        change="1.521.000 → 1.478.000"
        changeNote="−2,8% from 2025"
        explanation="A jump from one inventory to the next is worth a second look."
      />,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-container', 'card');
    expect(screen.getByText('Since inventory 2025')).toHaveClass(styles.eyebrow!);
    expect(screen.getByText('Ready for report').parentElement).toHaveClass(styles.tag!);
    expect(screen.getByText('Tonnes CO₂e a year')).toHaveClass(styles.title!);
    expect(screen.getByText('−43.000')).toHaveClass(styles.number!);
    expect(screen.getByText('tCO₂e')).toHaveClass(styles.unit!);
    expect(screen.getByText('1.521.000 → 1.478.000')).toHaveClass(styles.change!);
    expect(screen.getByText('−2,8% from 2025')).toHaveClass(styles.change!);
    expect(screen.getByText(/worth a second look/)).toHaveClass(styles.explanation!);
    expect(root.textContent).toBe(
      'Since inventory 2025Ready for reportTonnes CO₂e a year−43.000tCO₂e1.521.000 → 1.478.000−2,8% from 2025A jump from one inventory to the next is worth a second look.',
    );
  });

  it('sets the container from the prop', () => {
    const { container } = render(<BoxExplainer container="plain" value="12" />);
    expect(container.firstElementChild).toHaveAttribute('data-container', 'plain');
  });

  it('keeps the number and its unit in one paragraph', () => {
    render(<BoxExplainer value="−43.000" unit="tCO₂e" />);
    const value = screen.getByText('−43.000').parentElement!;
    expect(value.tagName).toBe('P');
    expect(value).toHaveClass(styles.value!);
    expect(within(value).getByText('tCO₂e')).toBeInTheDocument();
  });

  it('renders no empty part when its content is not given', () => {
    const { container } = render(<BoxExplainer value="12" />);
    for (const part of ['eyebrow', 'head', 'tag', 'title', 'unit', 'changes', 'explanation']) {
      expect(container.querySelector(`.${styles[part]}`)).toBeNull();
    }
    expect(screen.getByText('12')).toHaveClass(styles.number!);
  });

  it('shows one change line when only one is given', () => {
    const { container } = render(<BoxExplainer value="12" changeNote="−2,8% from 2025" />);
    expect(container.querySelectorAll(`.${styles.change}`)).toHaveLength(1);
  });

  it('passes other attributes and a class name to the root', () => {
    const { container } = render(
      <BoxExplainer value="12" id="change" className="mine" data-testid="box" />,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveAttribute('id', 'change');
    expect(root).toHaveClass(styles.root!, 'mine');
  });
});

describe('BoxExplainer.Badges', () => {
  it('renders the badges as a list named by the eyebrow, one item a child', () => {
    const { container } = render(
      <BoxExplainer.Badges eyebrow="Commitments and recognition">
        <div>Mitigation badge</div>
        <div>Adaptation badge</div>
        <div>Compliant badge 2027</div>
      </BoxExplainer.Badges>,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveClass(styles.root!);
    expect(root).toHaveAttribute('data-container', 'card');
    const list = screen.getByRole('list', { name: 'Commitments and recognition' });
    expect(list.tagName).toBe('UL');
    expect(list).toHaveClass(styles.badges!);
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(3);
    expect(items[1]).toHaveClass(styles.badge!);
    expect(items[1]).toHaveTextContent('Adaptation badge');
  });

  it('skips children that render nothing', () => {
    render(
      <BoxExplainer.Badges>
        <div>Mitigation badge</div>
        {false}
        {null}
      </BoxExplainer.Badges>,
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByRole('list')).not.toHaveAttribute('aria-labelledby');
  });

  it('shows the footer when an explanation or a link is given', () => {
    const { container, rerender } = render(
      <BoxExplainer.Badges
        container="plain"
        explanation="Riverton joined the Global Covenant of Mayors in March 2023."
        link={<a href="/badges">What the badges mean</a>}
      >
        <div>Mitigation badge</div>
      </BoxExplainer.Badges>,
    );
    expect(container.firstElementChild).toHaveAttribute('data-container', 'plain');
    const footer = container.querySelector(`.${styles.footer}`)!;
    expect(within(footer as HTMLElement).getByText(/Riverton joined/)).toHaveClass(
      styles.explanation!,
    );
    const link = screen.getByRole('link', { name: 'What the badges mean' });
    expect(link.parentElement).toHaveClass(styles.link!);

    rerender(
      <BoxExplainer.Badges link={<a href="/badges">What the badges mean</a>}>
        <div>Mitigation badge</div>
      </BoxExplainer.Badges>,
    );
    expect(container.querySelector(`.${styles.footer}`)).not.toBeNull();
    expect(container.querySelector(`.${styles.explanation}`)).toBeNull();

    rerender(
      <BoxExplainer.Badges>
        <div>Mitigation badge</div>
      </BoxExplainer.Badges>,
    );
    expect(container.querySelector(`.${styles.footer}`)).toBeNull();
  });

  it('reaches the link with the keyboard', async () => {
    const { default: userEvent } = await import('@testing-library/user-event');
    render(
      <BoxExplainer.Badges link={<a href="/badges">What the badges mean</a>}>
        <div>Mitigation badge</div>
      </BoxExplainer.Badges>,
    );
    await userEvent.tab();
    expect(screen.getByRole('link', { name: 'What the badges mean' })).toHaveFocus();
  });
});
