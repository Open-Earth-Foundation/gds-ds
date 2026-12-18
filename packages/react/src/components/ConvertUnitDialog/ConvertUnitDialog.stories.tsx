import type { Meta, StoryObj } from '@storybook/react-vite';
import { ConvertTrigger } from '../ConvertTrigger/ConvertTrigger';
import { ConvertUnitDialog } from './ConvertUnitDialog';

const units = [
  { value: 'm3', label: 'm³' },
  { value: 'kwh', label: 'kWh' },
  { value: 'gj', label: 'GJ' },
];
/** Terajoules per unit. The story does the arithmetic; the component does none. */
const toTJ: Record<string, number> = { m3: 35.48e-6, kwh: 3.6e-6, gj: 1e-3 };
const number = new Intl.NumberFormat('en', { maximumFractionDigits: 1 });
const convert = (value: string, from: string) => {
  const amount = Number(value.replace(/,/g, ''));
  return value.trim() && Number.isFinite(amount) ? number.format(amount * (toTJ[from] ?? 0)) : null;
};

const meta = {
  title: 'Data/Convert unit dialog',
  component: ConvertUnitDialog,
  parameters: { layout: 'centered' },
  args: {
    trigger: <ConvertTrigger aria-label="Convert the unit" />,
    units,
    toUnit: 'TJ',
    convert,
    defaultValue: '88,675,000',
    note: 'Natural gas: 35.48 MJ per m³ (net calorific value) · SEAI 2025, Ireland',
  },
  argTypes: { trigger: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ minHeight: 'var(--gds-size-dialog-md)', padding: 'var(--gds-space-inset-lg)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ConvertUnitDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Figma "Dialog · Convert unit": Popover, Inverse, md. Open, with an amount. */
export const Default: Story = { args: { defaultOpen: true } };

/** Closed: press the convert trigger. */
export const Closed: Story = {};

/** No amount yet: no figure, and the main action is disabled. */
export const Empty: Story = { args: { defaultOpen: true, defaultValue: '' } };

/** Not in Figma: the same content on the default layer. */
export const OnDefault: Story = { args: { defaultOpen: true, on: 'default' } };

/** The parent has the figure already and passes it as `result`. Every text is a prop. */
export const TextFromTheApp: Story = {
  args: {
    defaultOpen: true,
    convert: undefined,
    result: '3.146,2',
    defaultValue: '88.675.000',
    title: 'In TJ umrechnen',
    valueLabel: 'Wert',
    unitLabel: 'Einheit',
    useLabel: (figure: string) => `${figure} verwenden`,
    cancelLabel: 'Abbrechen',
    note: 'Erdgas: 35,48 MJ pro m³ (Heizwert) · SEAI 2025, Irland',
    footnote: 'Gespeichert wird erst mit Speichern in der Zeile.',
  },
};
