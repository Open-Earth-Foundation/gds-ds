import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { SelectableSectionCard } from './SelectableSectionCard';

const meta = {
  title: 'Data/Selectable section card',
  component: SelectableSectionCard,
  args: {
    title: 'Transportation',
    meta: '5 sub-sectors · 1 not occurring',
    value: '465.600',
    unit: 'tCO₂e',
    on: 'default',
    available: true,
  },
  argTypes: {
    on: { control: 'inline-radio', options: ['default', 'inverse'] },
    selected: { control: 'boolean' },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 'var(--gds-size-modal-lg)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SelectableSectionCard>;
export default meta;
type Story = StoryObj<typeof meta>;

const list = { display: 'grid', gap: 'var(--gds-space-gap-md)' } as const;
const inverse = {
  ...list,
  padding: 'var(--gds-space-inset-lg)',
  background: 'var(--gds-color-surface-inverse-base)',
} as const;

const transport = (
  <>
    <SelectableSectionCard.SubRow name="On-road" value="398.700" />
    <SelectableSectionCard.SubRow name="Rail" value="21.400" />
    <SelectableSectionCard.SubRow name="Waterborne navigation" value="12.400" />
    <SelectableSectionCard.SubRow name="Aviation" value="NO — no airport within the boundary" />
    <SelectableSectionCard.SubRow name="Off-road" value="33.100" />
  </>
);
const notReported = {
  title: 'IPPU — not reported (notation key NE)',
  meta: 'Optional under GCoM requirements — include it if your city has the data.',
  available: false,
  notReportedValue: 'Not estimated (NE)',
  value: undefined,
  unit: undefined,
} as const;

/** Figma Selected=Off, Open=Closed, Availability=Available. Hover the head for the tint; tab to it for the focus. */
export const Default: Story = { args: { children: transport } };

/** Figma Selected=On: the selected fill and the selected border. */
export const Selected: Story = { args: { children: transport, defaultSelected: true } };

/** Figma Open=Open: the active border and the sub-rows. */
export const Open: Story = { args: { children: transport, defaultOpen: true } };

/** Figma Selected=On, Open=Open. */
export const SelectedAndOpen: Story = {
  args: { children: transport, defaultSelected: true, defaultOpen: true },
};

/** Figma Availability=Not reported: a dashed border, no figure, nothing to open. The checkbox is disabled. */
export const NotReported: Story = { args: notReported };

/** The meta line shows only when it is given. */
export const WithoutMeta: Story = { args: { children: transport, meta: undefined } };

/** Figma Surface=Inverse: every state on a dark panel. */
export const OnInverse: Story = {
  args: { on: 'inverse' },
  render: (args) => (
    <div style={inverse}>
      <SelectableSectionCard {...args}>{transport}</SelectableSectionCard>
      <SelectableSectionCard {...args} defaultSelected>
        {transport}
      </SelectableSectionCard>
      <SelectableSectionCard {...args} defaultOpen>
        {transport}
      </SelectableSectionCard>
      <SelectableSectionCard {...args} defaultSelected defaultOpen>
        {transport}
      </SelectableSectionCard>
      <SelectableSectionCard {...args} {...notReported} />
    </div>
  ),
};

const sectors = [
  { id: 'energy', title: 'Stationary energy', meta: '9 sub-sectors', value: '1.204.900' },
  {
    id: 'transport',
    title: 'Transportation',
    meta: '5 sub-sectors · 1 not occurring',
    value: '465.600',
  },
  { id: 'waste', title: 'Waste', meta: '4 sub-sectors', value: '88.300' },
] as const;

/** The sectors to import: some chosen, one that has no data. The application holds what is chosen. */
export const List: Story = {
  render: function Render(args) {
    const [chosen, setChosen] = useState<string[]>(['energy', 'transport']);
    return (
      <div style={list}>
        {sectors.map((sector) => (
          <SelectableSectionCard
            {...args}
            key={sector.id}
            title={sector.title}
            meta={sector.meta}
            value={sector.value}
            selected={chosen.includes(sector.id)}
            onSelectedChange={(selected) =>
              setChosen((now) =>
                selected ? [...now, sector.id] : now.filter((id) => id !== sector.id),
              )
            }
          >
            {transport}
          </SelectableSectionCard>
        ))}
        <SelectableSectionCard {...args} {...notReported} />
        <p style={{ margin: 0, font: 'var(--gds-type-body-s)' }}>
          {chosen.length} of {sectors.length + 1} sectors chosen
        </p>
      </div>
    );
  },
};
