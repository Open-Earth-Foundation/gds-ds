import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import {
  FileUpload,
  formatFileSize,
  type FileRejectionReason,
  type FileUploadDropzoneProps,
} from './FileUpload';

// Story text follows the toolbar's Language switch (docs/component-conventions.md).
type Locale = 'en' | 'de' | 'es' | 'fr' | 'pt';
const locale = (globals: Record<string, unknown>) => (globals.locale ?? 'en') as Locale;

interface Copy {
  label: string;
  labelOne: string;
  description: string;
  required: string;
  list: string;
  complete: string;
  needed: string;
  edit: string;
  reasons: Record<FileRejectionReason, string>;
  remove: (name: string) => string;
}

const copy: Record<Locale, Copy> = {
  en: {
    label: 'Click or drag to upload your documents',
    labelOne: 'Click or drag to upload your file',
    description: 'PDF · up to 20 MB',
    required: 'Add at least one document to continue',
    list: 'Your documents',
    complete: 'Details complete',
    needed: 'Details needed',
    edit: 'Edit details',
    reasons: {
      type: 'Upload a PDF',
      size: 'Upload a file up to 20 MB',
      count: 'Upload one file at a time',
    },
    remove: (name) => `Remove ${name}`,
  },
  de: {
    label: 'Klicken oder ziehen Sie Ihre Dokumente hierher, um sie hochzuladen',
    labelOne: 'Klicken oder ziehen Sie Ihre Datei hierher, um sie hochzuladen',
    description: 'PDF · bis 20 MB',
    required: 'Fügen Sie mindestens ein Dokument hinzu, um fortzufahren',
    list: 'Ihre Dokumente',
    complete: 'Angaben vollständig',
    needed: 'Angaben erforderlich',
    edit: 'Angaben bearbeiten',
    reasons: {
      type: 'Laden Sie eine PDF-Datei hoch',
      size: 'Laden Sie eine Datei bis 20 MB hoch',
      count: 'Laden Sie jeweils nur eine Datei hoch',
    },
    remove: (name) => `${name} entfernen`,
  },
  es: {
    label: 'Haz clic o arrastra para subir tus documentos',
    labelOne: 'Haz clic o arrastra para subir tu archivo',
    description: 'PDF · hasta 20 MB',
    required: 'Añade al menos un documento para continuar',
    list: 'Tus documentos',
    complete: 'Datos completos',
    needed: 'Faltan datos',
    edit: 'Editar datos',
    reasons: {
      type: 'Sube un PDF',
      size: 'Sube un archivo de hasta 20 MB',
      count: 'Sube un archivo a la vez',
    },
    remove: (name) => `Quitar ${name}`,
  },
  fr: {
    label: 'Cliquez ou faites glisser pour importer vos documents',
    labelOne: 'Cliquez ou faites glisser pour importer votre fichier',
    description: 'PDF · jusqu’à 20 Mo',
    required: 'Ajoutez au moins un document pour continuer',
    list: 'Vos documents',
    complete: 'Informations complètes',
    needed: 'Informations requises',
    edit: 'Modifier les informations',
    reasons: {
      type: 'Importez un PDF',
      size: 'Importez un fichier de 20 Mo maximum',
      count: 'Importez un fichier à la fois',
    },
    remove: (name) => `Retirer ${name}`,
  },
  pt: {
    label: 'Clique ou arraste para enviar seus documentos',
    labelOne: 'Clique ou arraste para enviar seu arquivo',
    description: 'PDF · até 20 MB',
    required: 'Adicione pelo menos um documento para continuar',
    list: 'Seus documentos',
    complete: 'Dados completos',
    needed: 'Dados pendentes',
    edit: 'Editar dados',
    reasons: {
      type: 'Envie um PDF',
      size: 'Envie um arquivo de até 20 MB',
      count: 'Envie um arquivo por vez',
    },
    remove: (name) => `Remover ${name}`,
  },
};

const meta = {
  title: 'Core/FileUpload',
  component: FileUpload.Dropzone,
  args: {
    label: copy.en.label,
    description: copy.en.description,
    accept: '.pdf,application/pdf',
    maxSize: 20_000_000,
    multiple: true,
    onFiles: () => {},
  },
  // The label, description and error come from the Language switch; the rest stays in Controls.
  render: (args, { globals }) => {
    const t = copy[locale(globals)];
    return (
      <FileUpload.Dropzone
        {...args}
        label={args.multiple === false ? t.labelOne : t.label}
        description={t.description}
        error={args.error ? t.required : undefined}
      />
    );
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
export const Invalid: Story = { args: { error: copy.en.required } };
export const Disabled: Story = { args: { disabled: true } };
export const SingleFile: Story = { args: { label: copy.en.labelOne, multiple: false } };

export const List: Story = {
  render: (_args, { globals }) => {
    const lng = locale(globals);
    const t = copy[lng];
    return (
      <FileUpload.List aria-label={t.list}>
        <FileUpload.Item
          name="Riverton climate risk assessment 2024.pdf"
          meta={formatFileSize(2_100_000, lng)}
        >
          <Badge kind="good">{t.complete}</Badge>
          <Button variant="secondary" size="sm">
            {t.edit}
          </Button>
        </FileUpload.Item>
        <FileUpload.Item name="Flood hazard map.pdf" meta={formatFileSize(840_000, lng)}>
          <Badge kind="warning">{t.needed}</Badge>
          <Button variant="secondary" size="sm">
            {t.edit}
          </Button>
        </FileUpload.Item>
        <FileUpload.Item
          name="Heat vulnerability survey results, all districts, final version (2).pdf"
          meta={formatFileSize(19_400_000, lng)}
        />
        <FileUpload.Item
          name="hazards.csv"
          meta={formatFileSize(12_000, lng)}
          error={t.reasons.type}
        />
        <FileUpload.Item
          name="Annex scans.pdf"
          meta={formatFileSize(31_000_000, lng)}
          error={t.reasons.size}
        />
      </FileUpload.List>
    );
  },
};

function InteractiveDemo({ lng, ...args }: FileUploadDropzoneProps & { lng: Locale }) {
  const t = copy[lng];
  const [files, setFiles] = useState<Array<{ file: File; reason?: FileRejectionReason }>>([]);
  return (
    <div style={{ display: 'grid', gap: 'var(--gds-space-gap-md)' }}>
      <FileUpload.Dropzone
        {...args}
        label={t.label}
        description={t.description}
        onFiles={(accepted, rejected) =>
          setFiles((prev) => [...prev, ...accepted.map((file) => ({ file })), ...rejected])
        }
      />
      {files.length ? (
        <FileUpload.List aria-label={t.list}>
          {files.map(({ file, reason }, i) => (
            <FileUpload.Item
              key={`${file.name}-${i}`}
              name={file.name}
              meta={formatFileSize(file.size, lng)}
              error={reason ? t.reasons[reason] : undefined}
            >
              <IconButton
                variant="tertiary"
                size="sm"
                aria-label={t.remove(file.name)}
                onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
              >
                <Icon name="close" />
              </IconButton>
            </FileUpload.Item>
          ))}
        </FileUpload.List>
      ) : null}
    </div>
  );
}

/** Pick or drop files: accepted ones join the list, rejected ones show why, and each can be removed. */
export const Interactive: Story = {
  render: (args, { globals }) => <InteractiveDemo {...args} lng={locale(globals)} />,
};
