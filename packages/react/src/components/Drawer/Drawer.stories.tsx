import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Checkbox } from '../Checkbox/Checkbox';
import { Drawer, type DrawerSide } from './Drawer';

// Story text follows the toolbar's Language switch (docs/component-conventions.md).
type Locale = 'en' | 'de' | 'es' | 'fr' | 'pt';
const locale = (globals: Record<string, unknown>) => (globals.locale ?? 'en') as Locale;

interface Copy {
  open: string;
  title: string;
  description: string;
  close: string;
  parts: string[];
  filters: string;
  hazards: string[];
  apply: string;
  clear: string;
}

const copy: Record<Locale, Copy> = {
  en: {
    open: 'Contents',
    title: 'CRVA contents',
    description: 'Jump to any part. Your answers are saved as you go.',
    close: 'Close',
    parts: [
      'Upload and validate your sources',
      'A. City context',
      'B. Hazards',
      'C. Impacts',
      'D. Ability to adapt',
      'E. Priority risks',
      'Review and generate',
    ],
    filters: 'Filter hazards',
    hazards: ['Riverine flooding', 'Extreme heat', 'Drought', 'Storms', 'Landslides', 'Wildfire'],
    apply: 'Apply',
    clear: 'Clear',
  },
  de: {
    open: 'Inhalt',
    title: 'CRVA-Inhalt',
    description:
      'Springen Sie zu einem beliebigen Teil. Ihre Antworten werden laufend gespeichert.',
    close: 'Schließen',
    parts: [
      'Quellen hochladen und prüfen',
      'A. Stadtkontext',
      'B. Gefahren',
      'C. Auswirkungen',
      'D. Anpassungsfähigkeit',
      'E. Prioritäre Risiken',
      'Prüfen und erstellen',
    ],
    filters: 'Gefahren filtern',
    hazards: ['Flusshochwasser', 'Extreme Hitze', 'Dürre', 'Stürme', 'Erdrutsche', 'Waldbrände'],
    apply: 'Anwenden',
    clear: 'Zurücksetzen',
  },
  es: {
    open: 'Contenido',
    title: 'Contenido de la CRVA',
    description: 'Ve a cualquier parte. Tus respuestas se guardan sobre la marcha.',
    close: 'Cerrar',
    parts: [
      'Sube y valida tus fuentes',
      'A. Contexto de la ciudad',
      'B. Amenazas',
      'C. Impactos',
      'D. Capacidad de adaptación',
      'E. Riesgos prioritarios',
      'Revisar y generar',
    ],
    filters: 'Filtrar amenazas',
    hazards: [
      'Inundaciones fluviales',
      'Calor extremo',
      'Sequía',
      'Tormentas',
      'Deslizamientos',
      'Incendios forestales',
    ],
    apply: 'Aplicar',
    clear: 'Borrar',
  },
  fr: {
    open: 'Sommaire',
    title: 'Sommaire de la CRVA',
    description:
      'Accédez à n’importe quelle partie. Vos réponses sont enregistrées au fur et à mesure.',
    close: 'Fermer',
    parts: [
      'Importer et valider vos sources',
      'A. Contexte de la ville',
      'B. Aléas',
      'C. Impacts',
      'D. Capacité d’adaptation',
      'E. Risques prioritaires',
      'Vérifier et générer',
    ],
    filters: 'Filtrer les aléas',
    hazards: [
      'Inondations fluviales',
      'Chaleur extrême',
      'Sécheresse',
      'Tempêtes',
      'Glissements de terrain',
      'Feux de forêt',
    ],
    apply: 'Appliquer',
    clear: 'Effacer',
  },
  pt: {
    open: 'Conteúdo',
    title: 'Conteúdo da CRVA',
    description: 'Vá para qualquer parte. Suas respostas são salvas automaticamente.',
    close: 'Fechar',
    parts: [
      'Envie e valide suas fontes',
      'A. Contexto da cidade',
      'B. Ameaças',
      'C. Impactos',
      'D. Capacidade de adaptação',
      'E. Riscos prioritários',
      'Revisar e gerar',
    ],
    filters: 'Filtrar ameaças',
    hazards: [
      'Inundações fluviais',
      'Calor extremo',
      'Seca',
      'Tempestades',
      'Deslizamentos',
      'Incêndios florestais',
    ],
    apply: 'Aplicar',
    clear: 'Limpar',
  },
};

function ContentsDrawer({
  lng,
  side,
  defaultOpen,
}: {
  lng: Locale;
  side?: DrawerSide;
  defaultOpen?: boolean;
}) {
  const t = copy[lng];
  return (
    <Drawer.Root side={side} defaultOpen={defaultOpen}>
      <Drawer.Trigger render={<Button variant="secondary" />}>{t.open}</Drawer.Trigger>
      <Drawer.Popup title={t.title} description={t.description} closeLabel={t.close}>
        <nav aria-label={t.title}>
          <ol
            style={{
              margin: 0,
              paddingInlineStart: 'var(--gds-space-inset-md)',
              display: 'grid',
              gap: 'var(--gds-space-gap-sm)',
            }}
          >
            {t.parts.map((part) => (
              <li key={part}>
                <a href={`#${part}`} style={{ color: 'var(--gds-color-content-default-primary)' }}>
                  {part}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Drawer.Popup>
    </Drawer.Root>
  );
}

const meta = {
  title: 'Core/Drawer',
  component: Drawer.Root,
} satisfies Meta<typeof Drawer.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Slides in from the end edge (the right in left-to-right pages). Escape, the backdrop, the close button or a swipe closes it. */
export const Contents: Story = {
  render: (_args, { globals }) => <ContentsDrawer lng={locale(globals)} />,
};

export const StartSide: Story = {
  render: (_args, { globals }) => <ContentsDrawer lng={locale(globals)} side="start" />,
};

/** Footer actions stay pinned at the bottom; only the body scrolls. */
export const WithFooter: Story = {
  render: (_args, { globals }) => {
    const t = copy[locale(globals)];
    return (
      <Drawer.Root>
        <Drawer.Trigger render={<Button variant="secondary" />}>{t.filters}</Drawer.Trigger>
        <Drawer.Popup
          title={t.filters}
          closeLabel={t.close}
          footer={
            <>
              <Drawer.Close render={<Button variant="secondary" />}>{t.clear}</Drawer.Close>
              <Drawer.Close render={<Button />}>{t.apply}</Drawer.Close>
            </>
          }
        >
          <div style={{ display: 'grid', gap: 'var(--gds-space-gap-md)' }}>
            {[...t.hazards, ...t.hazards, ...t.hazards].map((h, i) => (
              <Checkbox key={`${h}-${i}`} defaultChecked={i < 2}>
                {h}
              </Checkbox>
            ))}
          </div>
        </Drawer.Popup>
      </Drawer.Root>
    );
  },
};

/** Open on load, for checking the layout and the theme. */
export const Open: Story = {
  render: (_args, { globals }) => <ContentsDrawer lng={locale(globals)} defaultOpen />,
};

/** A dark drawer. Say the layer on the popup and on every control inside it. */
export const OnInverse: Story = {
  render: (_args, { globals }) => {
    const t = copy[locale(globals)];
    return (
      <Drawer.Root>
        <Drawer.Trigger render={<Button variant="secondary" />}>{t.filters}</Drawer.Trigger>
        <Drawer.Popup
          on="inverse"
          title={t.filters}
          description={t.description}
          closeLabel={t.close}
          footer={
            <>
              <Drawer.Close render={<Button variant="secondary" on="inverse" />}>
                {t.clear}
              </Drawer.Close>
              <Drawer.Close render={<Button on="inverse" />}>{t.apply}</Drawer.Close>
            </>
          }
        >
          <div style={{ display: 'grid', gap: 'var(--gds-space-gap-md)' }}>
            {t.hazards.map((h, i) => (
              <Checkbox key={h} on="inverse" defaultChecked={i < 2}>
                {h}
              </Checkbox>
            ))}
          </div>
        </Drawer.Popup>
      </Drawer.Root>
    );
  },
};
