import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Citation } from '../Citation/Citation';
import { EvidenceBox } from './EvidenceBox';

// Story text follows the toolbar's Language switch (docs/component-conventions.md).
type Locale = 'en' | 'de' | 'es' | 'fr' | 'pt';
const locale = (globals: Record<string, unknown>) => (globals.locale ?? 'en') as Locale;

interface Copy {
  source: string;
  sources: string;
  note: string;
  change: string;
  noEvidence: string;
  hint: string;
  upload: string;
  pages: (page: number, end?: number) => string;
}

const range = (word: string) => (p: number, e?: number) =>
  e != null && e !== p ? `${word} ${p}–${e}` : `${word} ${p}`;

const copy: Record<Locale, Copy> = {
  en: {
    source: 'Source',
    sources: 'Sources',
    note: 'Matched by Clima from the documents you uploaded. Change it if it’s the wrong source.',
    change: 'Change',
    noEvidence: 'No evidence found',
    hint: 'Usually in: the climate action plan or urban heat island studies',
    upload: 'Upload the source',
    pages: range('p.'),
  },
  de: {
    source: 'Quelle',
    sources: 'Quellen',
    note: 'Von Clima aus Ihren hochgeladenen Dokumenten zugeordnet. Ändern Sie die Quelle, falls sie nicht stimmt.',
    change: 'Ändern',
    noEvidence: 'Keine Belege gefunden',
    hint: 'Meist zu finden in: dem Klimaaktionsplan oder Studien zu städtischen Wärmeinseln',
    upload: 'Quelle hochladen',
    pages: range('S.'),
  },
  es: {
    source: 'Fuente',
    sources: 'Fuentes',
    note: 'Clima la asignó a partir de los documentos que subiste. Cámbiala si no es la fuente correcta.',
    change: 'Cambiar',
    noEvidence: 'No se encontró evidencia',
    hint: 'Suele estar en: el plan de acción climática o estudios de islas de calor urbanas',
    upload: 'Subir la fuente',
    pages: (p, e) => (e != null && e !== p ? `págs. ${p}–${e}` : `pág. ${p}`),
  },
  fr: {
    source: 'Source',
    sources: 'Sources',
    note: 'Associée par Clima à partir des documents que vous avez importés. Modifiez-la si ce n’est pas la bonne source.',
    change: 'Modifier',
    noEvidence: 'Aucune preuve trouvée',
    hint: 'Se trouve généralement dans : le plan d’action climat ou les études sur les îlots de chaleur urbains',
    upload: 'Importer la source',
    pages: range('p.'),
  },
  pt: {
    source: 'Fonte',
    sources: 'Fontes',
    note: 'Associada pela Clima a partir dos documentos que você enviou. Altere-a se não for a fonte correta.',
    change: 'Alterar',
    noEvidence: 'Nenhuma evidência encontrada',
    hint: 'Geralmente em: o plano de ação climática ou estudos sobre ilhas de calor urbanas',
    upload: 'Enviar a fonte',
    pages: range('p.'),
  },
};

const meta = {
  title: 'Core/EvidenceBox',
  component: EvidenceBox,
  decorators: [
    (Story) => (
      <div style={{ width: 'min(100%, 36rem)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EvidenceBox>;
export default meta;
type Story = StoryObj<typeof meta>;

// Document names and quotes stay as the source wrote them; the box's own text follows the language.
export const Source: Story = {
  render: (_args, { globals }) => {
    const t = copy[locale(globals)];
    return (
      <EvidenceBox label={t.source}>
        <Citation label="Climate Action Plan 2020" page={6} pages={t.pages(6)} />
      </EvidenceBox>
    );
  },
};

export const SeveralSources: Story = {
  render: (_args, { globals }) => {
    const t = copy[locale(globals)];
    return (
      <EvidenceBox label={t.sources}>
        <Citation label="Census 2022" />
        <Citation label="Climate Action Plan 2020" page={38} pageEnd={42} pages={t.pages(38, 42)} />
      </EvidenceBox>
    );
  },
};

export const WithQuote: Story = {
  render: (_args, { globals }) => {
    const t = copy[locale(globals)];
    return (
      <EvidenceBox
        label={t.source}
        quote="Riverine flooding is the most frequent hazard, affecting low-lying districts along the Riv River two to three times a decade."
      >
        <Citation
          label="Climate Action Plan 2020"
          page={31}
          pages={t.pages(31)}
          onClick={() => {}}
        />
      </EvidenceBox>
    );
  },
};

export const WithNoteAndAction: Story = {
  render: (_args, { globals }) => {
    const t = copy[locale(globals)];
    return (
      <EvidenceBox
        note={t.note}
        actions={
          <Button variant="secondary" size="sm">
            {t.change}
          </Button>
        }
      >
        <Citation label="National Adaptation Plan 2022" page={34} pages={t.pages(34)} />
      </EvidenceBox>
    );
  },
};

export const NoEvidence: Story = {
  render: (_args, { globals }) => {
    const t = copy[locale(globals)];
    return (
      <EvidenceBox
        noEvidence={t.noEvidence}
        hint={t.hint}
        actions={
          <Button variant="secondary" size="sm">
            {t.upload}
          </Button>
        }
      />
    );
  },
};
