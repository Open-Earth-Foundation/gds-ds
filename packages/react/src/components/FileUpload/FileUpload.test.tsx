import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FileUpload, formatFileSize, sortFiles } from './FileUpload';
import styles from './FileUpload.module.css';

const pdf = (name = 'risk-assessment.pdf', size = 1000) =>
  new File([new Uint8Array(size)], name, { type: 'application/pdf' });
const csv = () => new File(['a,b'], 'hazards.csv', { type: 'text/csv' });

function drop(target: Element, files: File[], type: 'dragEnter' | 'drop' = 'drop') {
  const dataTransfer = { files, types: ['Files'], dropEffect: 'none' };
  const event = createEvent[type](target, { dataTransfer });
  fireEvent(target, event);
}

describe('FileUpload.Dropzone', () => {
  it('names the file input with the label and describes it with the formats', () => {
    render(
      <FileUpload.Dropzone
        label="Click or drag to upload your documents"
        description="PDF · up to 20 MB"
        onFiles={() => {}}
      />,
    );
    const input = screen.getByLabelText('Click or drag to upload your documents');
    expect(input).toHaveAttribute('type', 'file');
    expect(input).toHaveAccessibleDescription('PDF · up to 20 MB');
  });

  it('reports picked files, sorted by accept, maxSize and multiple', async () => {
    const onFiles = vi.fn();
    const { container } = render(
      <FileUpload.Dropzone
        label="Upload"
        accept=".pdf"
        maxSize={5000}
        multiple
        onFiles={onFiles}
      />,
    );
    const big = pdf('big.pdf', 6000);
    const ok = pdf();
    // A person clicks the visible zone, which is the input's <label>.
    const zone = container.querySelector(`.${styles.zone}`) as HTMLLabelElement;
    await userEvent.upload(zone, [ok, big], { applyAccept: false });
    expect(onFiles).toHaveBeenCalledWith([ok], [{ file: big, reason: 'size' }]);
  });

  it('opens the picker from the keyboard: the input takes the focus', async () => {
    render(<FileUpload.Dropzone label="Upload" onFiles={() => {}} />);
    await userEvent.tab();
    expect(screen.getByLabelText('Upload')).toHaveFocus();
  });

  it('shows the dragging state while files are over it, and reports dropped files', () => {
    const onFiles = vi.fn();
    const { container } = render(
      <FileUpload.Dropzone label="Upload" accept=".pdf" onFiles={onFiles} />,
    );
    const root = container.querySelector(`.${styles.root}`)!;
    const file = csv();
    drop(root, [file], 'dragEnter');
    expect(root).toHaveAttribute('data-dragging');
    drop(root, [file]);
    expect(root).not.toHaveAttribute('data-dragging');
    expect(onFiles).toHaveBeenCalledWith([], [{ file, reason: 'type' }]);
  });

  it('marks the dropzone invalid and shows the error instead of the description', () => {
    const { container } = render(
      <FileUpload.Dropzone
        label="Upload"
        description="PDF only"
        error="Add at least one document"
        onFiles={() => {}}
      />,
    );
    expect(container.querySelector(`.${styles.root}`)).toHaveAttribute('data-invalid');
    const input = screen.getByLabelText('Upload');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Add at least one document');
    expect(screen.queryByText('PDF only')).not.toBeInTheDocument();
  });

  it('ignores picks and drops when disabled', () => {
    const onFiles = vi.fn();
    const { container } = render(<FileUpload.Dropzone label="Upload" disabled onFiles={onFiles} />);
    const root = container.querySelector(`.${styles.root}`)!;
    expect(root).toHaveAttribute('data-disabled');
    expect(screen.getByLabelText('Upload')).toBeDisabled();
    drop(root, [pdf()], 'dragEnter');
    expect(root).not.toHaveAttribute('data-dragging');
    drop(root, [pdf()]);
    expect(onFiles).not.toHaveBeenCalled();
  });
});

describe('sortFiles', () => {
  it('matches extensions, MIME types and wildcards, case-insensitively', () => {
    const png = new File([''], 'MAP.PNG', { type: 'image/png' });
    expect(sortFiles([png], { accept: '.png' }).accepted).toEqual([png]);
    expect(sortFiles([png], { accept: 'image/*' }).accepted).toEqual([png]);
    expect(sortFiles([png], { accept: 'application/pdf, .csv' }).rejected).toEqual([
      { file: png, reason: 'type' },
    ]);
  });

  it('keeps one file unless multiple is set, and rejects the rest by count', () => {
    const a = pdf('a.pdf');
    const b = pdf('b.pdf');
    expect(sortFiles([a, b], {})).toEqual({
      accepted: [a],
      rejected: [{ file: b, reason: 'count' }],
    });
    expect(sortFiles([a, b], { multiple: true }).accepted).toEqual([a, b]);
  });
});

describe('FileUpload.List and Item', () => {
  it('lists files with their name, detail, error and actions', () => {
    render(
      <FileUpload.List aria-label="Your documents">
        <FileUpload.Item name="risk-assessment.pdf" meta="2.1 MB">
          <button type="button">Edit details</button>
        </FileUpload.Item>
        <FileUpload.Item name="hazards.csv" error="Upload a PDF" />
      </FileUpload.List>,
    );
    const items = screen.getAllByRole('listitem');
    expect(screen.getByRole('list', { name: 'Your documents' })).toBeInTheDocument();
    expect(items[0]).toHaveTextContent('risk-assessment.pdf2.1 MB');
    expect(screen.getByRole('button', { name: 'Edit details' })).toBeInTheDocument();
    expect(items[0]).not.toHaveAttribute('data-invalid');
    expect(items[1]).toHaveAttribute('data-invalid');
    expect(items[1]).toHaveTextContent('Upload a PDF');
    expect(screen.getByTitle('risk-assessment.pdf')).toBeInTheDocument();
  });
});

describe('formatFileSize', () => {
  it('uses the largest unit that keeps the number at 1 or more', () => {
    expect(formatFileSize(512, 'en')).toBe('512 bytes');
    expect(formatFileSize(2_100_000, 'en')).toBe('2.1 MB');
    expect(formatFileSize(20_000_000, 'en')).toBe('20 MB');
    expect(formatFileSize(1_500, 'de')).toBe('1,5 kB');
    // Spaces vary by locale (French uses a no-break space), so compare with plain spaces.
    const plain = (s: string) => s.replace(/\s/g, ' ');
    expect(plain(formatFileSize(2_100_000, 'fr'))).toBe('2,1 Mo');
    expect(plain(formatFileSize(512, 'fr'))).toBe('512 octets');
    expect(plain(formatFileSize(2_100_000, 'pt'))).toBe('2,1 MB');
  });
});
