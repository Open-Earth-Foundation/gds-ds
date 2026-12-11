import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Citation, formatPages } from './Citation';

describe('Citation', () => {
  it('shows the document and the page range', () => {
    const { container } = render(
      <Citation label="Climate Action Plan 2020" page={12} pageEnd={14} />,
    );
    expect(container.firstElementChild).toHaveTextContent('Climate Action Plan 2020p. 12–14');
    expect(screen.getByTitle('Climate Action Plan 2020')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('takes a citation from the API as it is', () => {
    const fromApi = {
      kind: 'document' as const,
      label: 'National Adaptation Plan 2022',
      page: 34,
      pageEnd: null,
      documentId: 'doc-1',
      quote: null,
    };
    const { label, page, pageEnd } = fromApi;
    render(<Citation label={label} page={page} pageEnd={pageEnd} />);
    expect(screen.getByText('p. 34')).toBeInTheDocument();
  });

  it('is a link with href and a button with onClick', async () => {
    const onClick = vi.fn();
    const { rerender } = render(<Citation label="CAP 2020" page={6} href="/docs/cap#page=6" />);
    expect(screen.getByRole('link', { name: /CAP 2020/ })).toHaveAttribute(
      'href',
      '/docs/cap#page=6',
    );
    rerender(<Citation label="CAP 2020" page={6} onClick={onClick} />);
    const button = screen.getByRole('button', { name: /CAP 2020/ });
    expect(button).toHaveAttribute('type', 'button');
    button.focus();
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('accepts translated pages', () => {
    render(<Citation label="Plan" page={3} pages="S. 3" />);
    expect(screen.getByText('S. 3')).toBeInTheDocument();
  });
});

describe('formatPages', () => {
  it('formats a page, a range, and nothing', () => {
    expect(formatPages(8)).toBe('p. 8');
    expect(formatPages(20, 28)).toBe('p. 20–28');
    expect(formatPages(5, 5)).toBe('p. 5');
    expect(formatPages(null, 4)).toBeUndefined();
  });
});
