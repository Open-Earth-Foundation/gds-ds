import { render, screen } from '@testing-library/react';
import { Citation } from '../Citation/Citation';
import { EvidenceBox } from './EvidenceBox';

describe('EvidenceBox', () => {
  it('shows the citations, the quote, the note and the actions', () => {
    const { container } = render(
      <EvidenceBox
        label="Sources"
        quote="Flooding along the river affects 12 000 residents each year."
        note="Matched by Clima from the documents you uploaded"
        actions={<button type="button">Change</button>}
      >
        <Citation label="Climate Action Plan 2020" page={12} />
        <Citation label="Census 2022" />
      </EvidenceBox>,
    );
    expect(container.firstElementChild).not.toHaveAttribute('data-no-evidence');
    expect(screen.getByText('Sources')).toBeInTheDocument();
    expect(screen.getByText('Climate Action Plan 2020')).toBeInTheDocument();
    expect(screen.getByText('Census 2022')).toBeInTheDocument();
    expect(container.querySelector('blockquote')).toHaveTextContent('Flooding along the river');
    expect(
      screen.getByText('Matched by Clima from the documents you uploaded'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Change' })).toBeInTheDocument();
  });

  it('shows "No evidence found" with a hint instead of citations and quote', () => {
    const { container } = render(
      <EvidenceBox
        noEvidence
        hint="Usually in: the climate action plan"
        quote="ignored"
        note="ignored note"
      >
        <Citation label="ignored citation" />
      </EvidenceBox>,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveAttribute('data-no-evidence');
    expect(root).toHaveTextContent('—No evidence found');
    expect(container.querySelector('[aria-hidden]')).toHaveTextContent('—');
    expect(screen.getByText('Usually in: the climate action plan')).toBeInTheDocument();
    expect(screen.queryByText('ignored citation')).not.toBeInTheDocument();
    expect(container.querySelector('blockquote')).not.toBeInTheDocument();
    expect(screen.queryByText('ignored note')).not.toBeInTheDocument();
  });

  it('translates the no-evidence text', () => {
    render(<EvidenceBox noEvidence="Keine Belege gefunden" />);
    expect(screen.getByText('Keine Belege gefunden')).toBeInTheDocument();
    expect(screen.queryByText('No evidence found')).not.toBeInTheDocument();
  });

  it('treats noEvidence={false} as found', () => {
    const { container } = render(
      <EvidenceBox noEvidence={false}>
        <Citation label="CAP 2020" />
      </EvidenceBox>,
    );
    expect(container.firstElementChild).not.toHaveAttribute('data-no-evidence');
    expect(screen.getByText('CAP 2020')).toBeInTheDocument();
  });
});
