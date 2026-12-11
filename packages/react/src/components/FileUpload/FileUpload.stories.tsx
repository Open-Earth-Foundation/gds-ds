import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { CloseIcon } from '../../icons';
import {
  FileUpload,
  formatFileSize,
  type FileRejection,
  type FileUploadDropzoneProps,
} from './FileUpload';

const meta = {
  title: 'Core/FileUpload',
  component: FileUpload.Dropzone,
  args: {
    label: 'Click or drag to upload your documents',
    description: 'PDF · up to 20 MB',
    accept: '.pdf,application/pdf',
    maxSize: 20_000_000,
    multiple: true,
    onFiles: () => {},
  },
  decorators: [
    (Story) => (
      <div style={{ width: 'min(100%, 36rem)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FileUpload.Dropzone>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Invalid: Story = { args: { error: 'Add at least one document to continue' } };
export const Disabled: Story = { args: { disabled: true } };
export const SingleFile: Story = {
  args: { label: 'Click or drag to upload your file', multiple: false },
};

export const List: Story = {
  render: () => (
    <FileUpload.List aria-label="Your documents">
      <FileUpload.Item name="Riverton climate risk assessment 2024.pdf" meta="2.1 MB">
        <Badge kind="good">Details complete</Badge>
        <Button variant="secondary" size="sm">
          Edit details
        </Button>
      </FileUpload.Item>
      <FileUpload.Item name="Flood hazard map.pdf" meta="840 kB">
        <Badge kind="warning">Details needed</Badge>
        <Button variant="secondary" size="sm">
          Edit details
        </Button>
      </FileUpload.Item>
      <FileUpload.Item
        name="Heat vulnerability survey results, all districts, final version (2).pdf"
        meta="19.4 MB"
      />
      <FileUpload.Item name="hazards.csv" meta="12 kB" error="Upload a PDF" />
      <FileUpload.Item name="Annex scans.pdf" meta="31 MB" error="Upload a file up to 20 MB" />
    </FileUpload.List>
  ),
};

const reasonText: Record<FileRejection['reason'], string> = {
  type: 'Upload a PDF',
  size: 'Upload a file up to 20 MB',
  count: 'Upload one file at a time',
};

function InteractiveDemo(args: FileUploadDropzoneProps) {
  const [files, setFiles] = useState<Array<{ file: File; error?: string }>>([]);
  return (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-md)' }}>
      <FileUpload.Dropzone
        {...args}
        onFiles={(accepted, rejected) =>
          setFiles((prev) => [
            ...prev,
            ...accepted.map((file) => ({ file })),
            ...rejected.map(({ file, reason }) => ({ file, error: reasonText[reason] })),
          ])
        }
      />
      {files.length ? (
        <FileUpload.List aria-label="Your documents">
          {files.map(({ file, error }, i) => (
            <FileUpload.Item
              key={`${file.name}-${i}`}
              name={file.name}
              meta={formatFileSize(file.size)}
              error={error}
            >
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label={`Remove ${file.name}`}
                onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
              >
                <CloseIcon />
              </Button>
            </FileUpload.Item>
          ))}
        </FileUpload.List>
      ) : null}
    </div>
  );
}

/** Pick or drop files: accepted ones join the list, rejected ones show why, and each can be removed. */
export const Interactive: Story = { render: (args) => <InteractiveDemo {...args} /> };
