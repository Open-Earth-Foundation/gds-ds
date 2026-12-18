import type { Meta, StoryObj } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import type { CSSProperties, ReactNode } from 'react';
import { Button } from '../Button/Button';
import { Link } from '../Link/Link';
import { PeriodSwitch } from '../PeriodSwitch/PeriodSwitch';
import { Tag } from '../Tag/Tag';
import { PageHeader } from './PageHeader';

const meta = {
  title: 'Shell/Page header',
  component: PageHeader,
  parameters: { layout: 'fullscreen' },
  args: {
    size: 'page',
    context: 'Your report 2027',
    title: 'Emissions Inventory',
    description: 'Riverton · GPC · 1 Jan – 31 Dec 2026 · CO₂, CH₄, N₂O',
  },
  argTypes: {
    size: { control: 'select', options: ['page', 'hero', 'section'] },
    as: { control: 'select', options: ['h1', 'h2'] },
  },
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The content pane a page header sits in. */
const pane: CSSProperties = {
  padding: 'var(--gds-space-inset-input-pane) var(--gds-space-inset-pane)',
  background: 'var(--gds-color-surface-default-subtle)',
};
/** The tool ground a hero sits on. */
const ground: CSSProperties = {
  padding: 'var(--gds-space-inset-input-pane) var(--gds-space-inset-pane)',
  background: 'var(--gds-color-surface-tool-base)',
};

const statusText = '1 change since the 12 May version · Report 2027 keeps using the 12 May version';

const period = (
  <PeriodSwitch aria-label="Report year" defaultValue="2027">
    <PeriodSwitch.Option value="2025">2025</PeriodSwitch.Option>
    <PeriodSwitch.Option value="2026">2026</PeriodSwitch.Option>
    <PeriodSwitch.Option value="2027">2027</PeriodSwitch.Option>
  </PeriodSwitch>
);

/** The links of the context row: plain text in Body M, 32 apart. */
function Links({ color }: { color: string }) {
  const link: CSSProperties = { font: 'var(--gds-type-body-m)', color, textDecoration: 'none' };
  return (
    <nav aria-label="Page" style={{ display: 'flex', gap: 'var(--gds-space-gap-nav)' }}>
      <a href="#add" style={link}>
        Add data
      </a>
      <a href="#about" style={link}>
        About
      </a>
      <a href="#download" style={link}>
        Download
      </a>
    </nav>
  );
}

const Pane = ({ children }: { children: ReactNode }) => <div style={pane}>{children}</div>;

/** Figma `Size = Page` as drawn: status, primary action and key figure on, the utilities off. */
export const Default: Story = {
  args: {
    status: (
      <>
        <Tag variant="dashed">Working</Tag>
        {statusText}
      </>
    ),
    actions: (
      <Button size="lg" arrow="right">
        Continue report
      </Button>
    ),
    figure: '1.478.000',
    unit: 'tCO₂e',
    figureCaption: '4,3 tCO₂e per person',
  },
  render: (args) => (
    <Pane>
      <PageHeader {...args} />
    </Pane>
  ),
};

/** Only the title is required. Each other part shows when its content is given. */
export const TitleOnly: Story = {
  args: { context: undefined, description: undefined },
  render: (args) => (
    <Pane>
      <PageHeader {...args} />
    </Pane>
  ),
};

/** Figma `Show secondary action`, `Show links` and `Show period`: the utilities at the end of the context row. */
export const WithUtilities: Story = {
  args: {
    ...Default.args,
    utilities: (
      <>
        <Button variant="secondary" size="md" dropdown>
          Add data
        </Button>
        <Links color="var(--gds-color-content-default-primary)" />
        {period}
      </>
    ),
  },
  render: Default.render,
};

/** Figma `Show Link`: a link at the end of the status line. */
export const StatusWithLink: Story = {
  args: {
    ...Default.args,
    actions: undefined,
    status: (
      <>
        <Tag variant="dashed">Working</Tag>
        {statusText}
        <Link variant="arrow" href="#report">
          Continue report
        </Link>
      </>
    ),
  },
  render: Default.render,
};

/** Figma `Size = Hero`: on the tool ground. The parts in the slots take their inverse layer, and the action is the yellow one. */
export const Hero: Story = {
  args: {
    size: 'hero',
    status: (
      <>
        <Tag variant="dashed" on="inverse">
          Working
        </Tag>
        {statusText}
      </>
    ),
    actions: (
      <Button variant="action" size="lg" arrow="right">
        Continue report
      </Button>
    ),
    figure: '1.478.000',
    unit: 'tCO₂e',
    figureCaption: '4,3 tCO₂e per person',
  },
  render: (args) => (
    <div style={ground}>
      <PageHeader {...args} />
    </div>
  ),
};

/** Hero with the utilities: the secondary button and the links on the tool ground. */
export const HeroWithUtilities: Story = {
  args: {
    ...Hero.args,
    utilities: (
      <>
        <Button variant="secondary" size="md" on="inverse" dropdown>
          Add data
        </Button>
        <Links color="var(--gds-color-content-on-tool-primary)" />
      </>
    ),
  },
  render: Hero.render,
};

/** Figma `Size = Section`: eyebrow, title in Serif S and description. The title is a level 2 heading here. */
export const Section: Story = {
  args: { size: 'section', as: 'h2' },
  render: (args) => (
    <Pane>
      <PageHeader {...args} />
    </Pane>
  ),
};

/** A page header with section headers under it: one `h1`, then `h2`. */
export const PageWithSections: Story = {
  render: (args) => (
    <div style={{ ...pane, display: 'grid', gap: 'var(--gds-space-gap-layout)' }}>
      <PageHeader {...args} utilities={period} />
      <PageHeader
        size="section"
        as="h2"
        context="Sector 1"
        title="Stationary energy"
        description="Fuel and electricity used in buildings and industry."
      />
      <PageHeader
        size="section"
        as="h2"
        context="Sector 2"
        title="Transportation"
        description="Fuel and electricity used to move people and goods."
      />
    </div>
  ),
};

/** The hero reads the text colour of the tool ground, so it follows the tool it sits in. */
export const AcrossTools: Story = {
  args: { ...Hero.args, actions: undefined, status: undefined },
  render: (args) => (
    <div style={{ display: 'grid' }}>
      {tools.map((tool) => (
        <div key={tool} data-gds-tool={tool} style={ground}>
          <PageHeader {...args} as="h2" context={toolNames[tool]} />
        </div>
      ))}
    </div>
  ),
};
