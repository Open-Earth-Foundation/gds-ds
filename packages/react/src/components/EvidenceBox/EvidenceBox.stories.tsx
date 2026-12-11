import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Citation } from '../Citation/Citation';
import { EvidenceBox } from './EvidenceBox';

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

export const Source: Story = {
  args: {
    label: 'Source',
    children: <Citation label="Climate Action Plan 2020" page={6} />,
  },
};

export const SeveralSources: Story = {
  args: {
    label: 'Sources',
    children: (
      <>
        <Citation label="Census 2022" />
        <Citation label="Climate Action Plan 2020" page={38} pageEnd={42} />
      </>
    ),
  },
};

export const WithQuote: Story = {
  args: {
    label: 'Source',
    children: <Citation label="Climate Action Plan 2020" page={31} onClick={() => {}} />,
    quote:
      'Riverine flooding is the most frequent hazard, affecting low-lying districts along the Riv River two to three times a decade.',
  },
};

export const WithNoteAndAction: Story = {
  args: {
    children: <Citation label="National Adaptation Plan 2022" page={34} />,
    note: 'Matched by Clima from the documents you uploaded. Change it if it’s the wrong source.',
    actions: (
      <Button variant="secondary" size="sm">
        Change
      </Button>
    ),
  },
};

export const NoEvidence: Story = {
  args: {
    noEvidence: true,
    hint: 'Usually in: the climate action plan or urban heat island studies',
    actions: (
      <Button variant="secondary" size="sm">
        Upload the source
      </Button>
    ),
  },
};

export const NoEvidenceTranslated: Story = {
  args: {
    noEvidence: 'No se encontró evidencia',
    hint: 'Suele estar en: el plan de acción climática',
  },
};
