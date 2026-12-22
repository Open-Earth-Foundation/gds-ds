import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Steps } from './Steps';
import styles from './Steps.module.css';

const Example = () => (
  <Steps aria-label="Inventory steps">
    <Steps.Step href="/overview" current status="2 of 4 sections">
      Overview
    </Steps.Step>
    <Steps.Step href="/profile" progress="complete" status="Complete">
      City profile
    </Steps.Step>
    <Steps.Step href="/risk" progress="in-progress" value={25} status="In progress" signal>
      Risk assessment
    </Steps.Step>
    <Steps.Step href="/plan" progress="not-started" status="Not started">
      Climate action plan
    </Steps.Step>
  </Steps>
);

describe('Steps', () => {
  it('is a named navigation with an ordered list of links', () => {
    render(<Example />);
    const nav = screen.getByRole('navigation', { name: 'Inventory steps' });
    expect(nav).toHaveClass(styles.root!);
    const list = within(nav).getByRole('list');
    expect(list.tagName).toBe('OL');
    expect(within(list).getAllByRole('listitem')).toHaveLength(4);
    expect(within(nav).getAllByRole('link')).toHaveLength(4);
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
  });

  it('marks the current step and only that one', () => {
    render(<Example />);
    const current = screen.getByRole('link', { current: 'step' });
    expect(current).toHaveAttribute('href', '/overview');
    expect(current).toHaveAttribute('data-current');
    expect(screen.getAllByRole('link').filter((a) => a.hasAttribute('aria-current'))).toHaveLength(
      1,
    );
    expect(screen.getByRole('link', { name: /City profile/ })).not.toHaveAttribute('data-current');
  });

  it('names a step by its label and status', () => {
    render(<Example />);
    expect(screen.getByRole('link', { name: 'City profile Complete' })).toHaveAttribute(
      'href',
      '/profile',
    );
  });

  it('carries the progress as a data attribute and draws the line for it', () => {
    render(<Example />);
    const complete = screen.getByRole('link', { name: /City profile/ });
    expect(complete).toHaveAttribute('data-progress', 'complete');
    expect(complete.querySelector(`.${styles.done}`)).toHaveStyle({ width: '100%' });
    expect(complete.querySelector(`.${styles.rest}`)).toBeNull();

    const part = screen.getByRole('link', { name: /Risk assessment/ });
    expect(part).toHaveAttribute('data-progress', 'in-progress');
    expect(part.querySelector(`.${styles.done}`)).toHaveStyle({ width: '25%' });
    expect(part.querySelector(`.${styles.rest}`)).not.toBeNull();

    const none = screen.getByRole('link', { name: /Climate action plan/ });
    expect(none.querySelector(`.${styles.done}`)).toBeNull();
    expect(none.querySelector(`.${styles.rest}`)).not.toBeNull();

    const current = screen.getByRole('link', { current: 'step' });
    expect(current).not.toHaveAttribute('data-progress');
    expect(current.querySelector(`.${styles.progress}`)).toBeNull();
  });

  it('keeps the share between 0 and 100', () => {
    render(
      <Steps aria-label="Steps">
        <Steps.Step href="/a" progress="in-progress" value={140}>
          Over
        </Steps.Step>
        <Steps.Step href="/b" progress="in-progress" value={-5}>
          Under
        </Steps.Step>
      </Steps>,
    );
    const over = screen.getByRole('link', { name: 'Over' });
    expect(over.querySelector(`.${styles.done}`)).toHaveStyle({ width: '100%' });
    expect(over.querySelector(`.${styles.rest}`)).toBeNull();
    const under = screen.getByRole('link', { name: 'Under' });
    expect(under.querySelector(`.${styles.done}`)).toBeNull();
    expect(under.querySelector(`.${styles.rest}`)).not.toBeNull();
  });

  it('names the attention dot, and takes another name', () => {
    render(
      <Steps aria-label="Steps">
        <Steps.Step href="/a" signal>
          One
        </Steps.Step>
        <Steps.Step href="/b" signal="Two errors">
          Two
        </Steps.Step>
      </Steps>,
    );
    const one = screen.getByRole('link', { name: 'One Needs attention' });
    expect(one).toHaveAttribute('data-signal');
    expect(within(one).getByRole('img', { name: 'Needs attention' })).toHaveClass(styles.signal!);
    expect(screen.getByRole('link', { name: 'Two Two errors' })).toBeInTheDocument();
  });

  it('shows the dot before the status while editing, without a line, and does not read it twice', () => {
    render(
      <Steps aria-label="Steps">
        <Steps.Step href="/a" current progress="editing" status="Editing">
          Overview
        </Steps.Step>
      </Steps>,
    );
    const step = screen.getByRole('link', { name: 'Overview Editing' });
    expect(step).toHaveAttribute('data-progress', 'editing');
    expect(step).toHaveAttribute('data-signal');
    const meta = step.querySelector(`.${styles.meta}`)!;
    expect(meta.firstElementChild).toHaveClass(styles.signal!);
    expect(meta.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(step.querySelector(`.${styles.progress}`)).toBeNull();
  });

  it('renders the step as the element in render, with the same attributes and content', () => {
    render(
      <Steps aria-label="Steps">
        <Steps.Step render={<button type="button" data-router />} current status="Saved">
          Overview
        </Steps.Step>
      </Steps>,
    );
    const step = screen.getByRole('button', { name: 'Overview Saved' });
    expect(step).toHaveAttribute('data-router');
    expect(step).toHaveAttribute('aria-current', 'step');
    expect(step).toHaveClass(styles.step!);
  });

  it('is reached with Tab, one step after the other, and followed with Enter', async () => {
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    render(
      <Steps aria-label="Steps">
        <Steps.Step href="/a">One</Steps.Step>
        <Steps.Step href="/b" onClick={onClick}>
          Two
        </Steps.Step>
      </Steps>,
    );
    await userEvent.tab();
    expect(screen.getByRole('link', { name: 'One' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('link', { name: 'Two' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('brings the current step to the middle of a row that scrolls', () => {
    const rect = (left: number, width: number) => ({ left, width }) as DOMRect;
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(300);
    vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(900);
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.getAttribute('aria-current') === 'step' ? rect(600, 100) : rect(0, 300);
    });
    render(
      <Steps aria-label="Steps">
        <Steps.Step href="#a">Start</Steps.Step>
        <Steps.Step href="#b">Data</Steps.Step>
        <Steps.Step href="#c" current>
          Review
        </Steps.Step>
      </Steps>,
    );
    // The step starts at 600 and is 100 wide; the row is 300 wide: 600 - (300 - 100) / 2.
    expect(screen.getByRole('list').scrollLeft).toBe(500);
    vi.restoreAllMocks();
  });
});
