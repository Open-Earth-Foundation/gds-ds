import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import { toolNames, tools } from '@open-earth-foundation/gds-tokens';
import { Icon, iconNames } from '../components/Icon/Icon';
import { Logo } from '../components/Logo/Logo';
import { StatusIcon } from '../components/StatusIcon/StatusIcon';
import { ToolIcon } from '../components/ToolIcon/ToolIcon';
import {
  deprecated,
  descriptionOf,
  gdsOnly,
  gdsOnlyPaths,
  removeIn,
  under,
  v,
  valueOf,
} from './data';
import styles from './Docs.module.css';

const meta = {
  title: 'Tokens',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const Page = ({ title, lede, children }: { title: string; lede: string; children: ReactNode }) => (
  <main className={styles.root}>
    <header className={styles.hero}>
      <p className={styles.eyebrow}>Tokens</p>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.lede}>{lede}</p>
    </header>
    {children}
  </main>
);

const Section = ({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: ReactNode;
}) => (
  <section className={styles.section}>
    <h2 className={styles.heading}>{title}</h2>
    {note && <p className={styles.text}>{note}</p>}
    {children}
  </section>
);

/** Marks a token the 1508 Figma file does not have. */
const NotInFigma = ({ path }: { path: string }) =>
  gdsOnly(path) ? <span className={styles.flag}>not in Figma</span> : null;

const COLOR_ROLES: [string, string, string][] = [
  [
    'surface',
    'Surface',
    'Grounds. default is the light layer, inverse the dark panels, highlight the yellow of the one thing that needs you, tool the ground of the tool you are in.',
  ],
  [
    'content',
    'Content',
    'Text and icons, named after the ground they sit on: default, on-inverse, on-highlight, on-tool.',
  ],
  ['line', 'Line', 'border outlines a shape, divider separates content, focus is the focus ring.'],
  [
    'interactive',
    'Interactive',
    'Fills and labels of what you can press, a group per kind of control: default is the primary action, subtle the secondary, highlight the action that needs you, item a row, field an editable field.',
  ],
  ['status', 'Status', 'ready is from Figma. The four status colours and neutral are ours.'],
  [
    'data',
    'Data',
    'Charts: the five GPC sectors and the tool accent are from Figma; the categorical, sequential and diverging series are ours.',
  ],
  ['ai', 'AI', 'Marks content a model proposed and a person has not confirmed.'],
];

const Swatch = ({ path }: { path: string }) => (
  <div className={styles.swatch} title={descriptionOf(path)}>
    <span className={styles.chip} style={{ background: v(path) }} />
    <span className={styles.meta}>
      <span className={styles.name}>{path.replace(/^color\./, '')}</span>
      <span className={styles.value}>
        {valueOf(path)} <NotInFigma path={path} />
      </span>
    </span>
  </div>
);

// The order of the Figma Primitives collection: the neutral scale, then the hues.
const RAMPS = [
  'neutral',
  'navy',
  'blue',
  'green',
  'lime',
  'yellow',
  'red',
  'purple',
  'orange',
  'pink',
  'azure',
];

export const Colour: Story = {
  render: () => (
    <Page
      title="Colour"
      lede="Components use roles, never a ramp step. A role says which ground it is for; there is no dark mode. The roles of the tool you are in change with the Tool switch in the toolbar."
    >
      {COLOR_ROLES.map(([group, title, note]) => (
        <Section key={group} title={title} note={note}>
          <div className={styles.swatches}>
            {under(`color.${group}`).map((path) => (
              <Swatch key={path} path={path} />
            ))}
          </div>
        </Section>
      ))}
      <Section
        title="Primitive ramps"
        note="The raw steps the roles point at, as the Figma file holds them. Neutral runs from 0, white, to 11, black; each hue from 1, the lightest, to 11, the darkest."
      >
        <div className={styles.rows}>
          {RAMPS.map((hue) => (
            <div key={hue} className={styles.row}>
              <span className={styles.name}>{hue}</span>
              <div className={styles.ramp}>
                {under(`color.${hue}`).map((path) => (
                  <span
                    key={path}
                    className={styles.rampCell}
                    style={{ background: v(path) }}
                    title={`${path} ${valueOf(path)}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};

const TYPE_GROUPS: [string, string, string[], string][] = [
  [
    'Serif',
    'Instrument Serif. Page titles and headlines, large and few.',
    ['serif-xl', 'serif-l', 'serif-m', 'serif-s', 'serif-xs'],
    'Report 2026',
  ],
  [
    'Headings',
    'Instrument Sans. Titles inside the page.',
    ['display', 'title', 'subtitle'],
    'Greenhouse gas inventory',
  ],
  [
    'Body',
    'Instrument Sans. Running text and controls; strong is the same size, medium weight.',
    ['body-m', 'body-m-strong', 'body-s', 'body-s-strong', 'link'],
    'Stationary energy covers fuel burnt in buildings.',
  ],
  ['Numbers', 'Key figures.', ['number-m', 'number-s'], '1,204,000'],
  [
    'Labels',
    'JetBrains Mono for eyebrows and meta lines; the wordmark for the name of a tool.',
    ['label', 'label-s', 'wordmark'],
    'Sector · 2026',
  ],
];

const typeStyle = (path: string): CSSProperties => ({
  font: v(path),
  letterSpacing: v(`${path}.letter-spacing`),
  textTransform: v(`${path}.text-transform`) as CSSProperties['textTransform'],
});

export const Type: Story = {
  render: () => (
    <Page
      title="Type"
      lede="The 18 text styles of the Figma file, under the same names. Each sets family, size, weight, line height, letter spacing and case together, so a component names one style instead of six values."
    >
      {TYPE_GROUPS.map(([title, note, names, sample]) => (
        <Section key={title} title={title} note={note}>
          <div className={styles.rows}>
            {names.map((name) => {
              const path = `type.${name}`;
              return (
                <div key={path} className={styles.row} title={descriptionOf(path)}>
                  <span className={styles.meta}>
                    <span className={styles.name}>{path}</span>
                    <span className={styles.value}>{valueOf(path)}</span>
                  </span>
                  <span className={styles.sample} style={typeStyle(path)}>
                    {sample}
                  </span>
                </div>
              );
            })}
          </div>
        </Section>
      ))}
    </Page>
  ),
};

const Rows = ({ prefix, sample }: { prefix: string; sample: (path: string) => ReactNode }) => (
  <div className={styles.rows}>
    {roles(prefix).map((path) => (
      <div key={path} className={styles.row} title={descriptionOf(path)}>
        <span className={styles.meta}>
          <span className={styles.name}>{path}</span>
          <span className={styles.value}>
            {valueOf(path)} <NotInFigma path={path} />
          </span>
        </span>
        {sample(path)}
      </div>
    ))}
  </div>
);

/** Roles only: the numbered primitive steps under the same prefix are left out. */
const roles = (prefix: string) =>
  under(prefix).filter((path) => !/^\.(\d[\d-]*|full|px\.\d+)$/.test(path.slice(prefix.length)));

const bar = (path: string) => <span className={styles.bar} style={{ width: v(path) }} />;

export const SpaceAndShape: Story = {
  name: 'Space and shape',
  render: () => (
    <Page
      title="Space and shape"
      lede="Spacing, sizes, corners, line widths and elevation come in short ladders with a named job for each step."
    >
      <Section title="Inset" note="Padding inside a container.">
        <Rows prefix="space.inset" sample={bar} />
      </Section>
      <Section title="Gap" note="Distance between siblings.">
        <Rows prefix="space.gap" sample={bar} />
      </Section>
      <Section title="Control and icon sizes" note="Heights of controls and the icons inside them.">
        <Rows prefix="size.control" sample={bar} />
        <Rows prefix="size.icon" sample={bar} />
      </Section>
      <Section
        title="Radius"
        note="Corners follow the size of the thing: a mark, a small control, a control, a container, a tab, a pane. Pill is for round things only."
      >
        <Rows
          prefix="radius"
          sample={(path) => <span className={styles.box} style={{ borderRadius: v(path) }} />}
        />
      </Section>
      <Section title="Line width" note="Outlines, the focus ring, icon strokes and chart lines.">
        <Rows
          prefix="border.width"
          sample={(path) => <span className={styles.box} style={{ borderWidth: v(path) }} />}
        />
      </Section>
      <Section
        title="Elevation"
        note="A shadow follows the layer: pane on the tool ground, input-pane for the dark input pane, float for menus and popovers, raised for dark panels."
      >
        <Rows
          prefix="elevation"
          sample={(path) => <span className={styles.box} style={{ boxShadow: v(path) }} />}
        />
      </Section>
    </Page>
  ),
};

// The names a tool changes: the same eight in each of the seven tool files.
const TOOL_ROLES = [
  'color.surface.tool.base',
  'color.surface.tool.accent',
  'color.surface.tool.tint',
  'color.surface.on-tool.selected',
  'color.content.on-tool.primary',
  'color.content.on-tool-accent.primary',
  'color.line.border.on-tool',
  'color.data.accent',
];

export const ToolThemes: Story = {
  name: 'Tool themes',
  render: () => (
    <Page
      title="Tool themes"
      lede="Each of the seven tools has its colour. A screen, or any region of it, takes the colours of its tool from one attribute, data-gds-tool. Eight roles change; every component that reads them follows, and nothing else does."
    >
      <Section
        title="The seven tools"
        note="Digital Service is the default and needs no attribute. The ground carries the tool: top bar, steps band and footer. The accent is only a fill behind its own text colour. The data accent is the tool in a chart."
      >
        <div className={styles.tools}>
          {tools.map((tool) => (
            <div key={tool} className={styles.tool} data-gds-tool={tool}>
              <div className={styles.toolGround}>
                <ToolIcon tool={tool} tone="light" size="sm" />
                <span className={styles.toolName}>{toolNames[tool]}</span>
                <span className={styles.toolSelected}>Selected</span>
                <span className={styles.toolAccent}>
                  <Icon name="check" />
                </span>
              </div>
              <div className={styles.toolRoles}>
                <span className={styles.value}>data-gds-tool=&quot;{tool}&quot;</span>
                {TOOL_ROLES.map((path) => (
                  <div key={path} className={styles.swatch} title={descriptionOf(path)}>
                    <span className={styles.chipSmall} style={{ background: v(path) }} />
                    <span className={styles.meta}>
                      <span className={styles.name}>{path.replace(/^color\./, '')}</span>
                      <span className={styles.value}>{valueOf(path, tool)}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};

const LAYERS: {
  name: string;
  ground: string;
  primary: string;
  secondary?: string;
  border: string;
  note: string;
  on: string;
}[] = [
  {
    name: 'Default',
    ground: 'color.surface.default.base',
    primary: 'color.content.default.primary',
    secondary: 'color.content.default.secondary',
    border: 'color.line.border.strong',
    note: 'The light layer: panes, cards, dialogs. surface.default.subtle is the page behind them, emphasized a quiet fill inside them.',
    on: 'on="default"',
  },
  {
    name: 'Inverse',
    ground: 'color.surface.inverse.base',
    primary: 'color.content.on-inverse.primary',
    secondary: 'color.content.on-inverse.secondary',
    border: 'color.line.border.on-inverse',
    note: 'Dark panels: the input pane, the footer of a card, a tooltip. Not a mode: a dark panel sits next to light ones on the same screen.',
    on: 'on="inverse"',
  },
  {
    name: 'Highlight',
    ground: 'color.surface.highlight.base',
    primary: 'color.content.on-highlight.primary',
    border: 'color.content.on-highlight.primary',
    note: 'The yellow of the one thing that needs you: the Action button, the signal on a step, an attention tag. Never a ground for a region.',
    on: 'set by the component',
  },
  {
    name: 'Tool',
    ground: 'color.surface.tool.base',
    primary: 'color.content.on-tool.primary',
    border: 'color.line.border.on-tool',
    note: 'The ground of the tool you are in: top bar, steps band, footer. Components made for it (Steps, TopBar, ToolSwitcher) read the on-tool roles themselves.',
    on: 'set by the component',
  },
];

export const Layers: Story = {
  render: () => (
    <Page
      title="Layers"
      lede="There is no dark mode. A screen is made of layers, and each role says which layer it is for: content.default sits on surface.default, content.on-inverse on surface.inverse. A component is told its layer with the on prop; it does not guess it from the page."
    >
      <Section
        title="The four grounds"
        note="Pick the ground, then use the content and line roles named after it. Mixing layers (default text on an inverse panel) is the one mistake the names are there to prevent."
      >
        <div className={styles.layers}>
          {LAYERS.map((layer) => (
            <div
              key={layer.name}
              className={styles.layer}
              style={{
                background: v(layer.ground),
                color: v(layer.primary),
                borderColor: v(layer.border),
              }}
            >
              <span className={styles.layerName}>{layer.name}</span>
              <span className={styles.layerRole}>{layer.ground.replace(/^color\./, '')}</span>
              <span className={styles.layerRole}>{layer.primary.replace(/^color\./, '')}</span>
              {layer.secondary && (
                <span className={styles.layerRole} style={{ color: v(layer.secondary) }}>
                  {layer.secondary.replace(/^color\./, '')}
                </span>
              )}
              <span className={styles.layerRole}>{layer.border.replace(/^color\./, '')}</span>
              <span className={styles.layerNote}>{layer.note}</span>
              <span className={styles.layerRole}>{layer.on}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section
        title="In code"
        note="Figma calls the property On, Layer or Surface depending on the component. In code it is always on, with the values default and inverse."
      >
        <pre className={styles.pre}>
          {[
            '<section style={{ background: "var(--gds-color-surface-inverse-base)" }}>',
            '  <Button on="inverse">Save</Button>',
            '  <Tag on="inverse" variant="dashed">Provisional</Tag>',
            '</section>',
          ].join('\n')}
        </pre>
      </Section>
    </Page>
  ),
};

const STATUSES = ['complete', 'in-progress', 'not-started'] as const;

export const Icons: Story = {
  render: () => (
    <Page
      title="Icons"
      lede="The icons of the Figma file, drawn once and coloured by the text around them. An icon next to a label is decoration; an icon alone needs a label."
    >
      <Section
        title="Interface icons"
        note={`${iconNames.length} icons on a 16 px grid with a 1.5 px line that keeps its width at every size. <Icon name="…" size="sm | md | lg" />.`}
      >
        <div className={styles.icons}>
          {iconNames.map((name) => (
            <div key={name} className={styles.icon}>
              <Icon name={name} size="lg" />
              <span className={styles.value}>{name}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section
        title="Tool icons"
        note="One symbol per tool, in three tones: dark on a light ground, light on the tool ground, accent on the tool accent. The tool colour comes from data-gds-tool."
      >
        <div className={styles.icons}>
          {tools.map((tool) => (
            <div key={tool} className={styles.icon} data-gds-tool={tool}>
              <ToolIcon tool={tool} tone="dark" />
              <span className={styles.toolChip}>
                <ToolIcon tool={tool} tone="light" />
              </span>
              <span className={styles.value}>{tool}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section
        title="Status icons"
        note="Where a piece of work stands: complete, in progress, not started. The label defaults to the status in words."
      >
        <div className={styles.icons}>
          {STATUSES.map((status) => (
            <div key={status} className={styles.icon}>
              <StatusIcon status={status} />
              <span className={styles.value}>{status}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Logo" note="The GCoM Digital Service logo, in two heights.">
        <div className={styles.icons}>
          <Logo size="m" />
          <Logo size="s" />
        </div>
      </Section>
    </Page>
  ),
};

// gds-only tokens by their first two path segments (colour by three), with how many each holds.
const GDS_ONLY_GROUPS = [
  ...gdsOnlyPaths
    .reduce((groups, path) => {
      const parts = path.split('.');
      const group = parts.slice(0, parts[0] === 'color' ? 2 : 1).join('.');
      return groups.set(group, [...(groups.get(group) ?? []), path]);
    }, new Map<string, string[]>())
    .entries(),
];

export const Names: Story = {
  name: 'Deprecated and not in Figma',
  render: () => (
    <Page
      title="Deprecated and not in Figma"
      lede="Two lists a developer needs when moving to 1.0: the names that changed, and the tokens the code has that the Figma file does not."
    >
      <Section
        title={`Deprecated names (${deprecated.length} CSS variables)`}
        note={`A name published in 0.1.2 that changed is still written, with the value of its replacement, until ${removeIn}. The lint rule gds/no-deprecated-tokens reports it in a stylesheet. Tier 1 names are not kept.`}
      >
        <div className={styles.rows}>
          {deprecated.map(([from, to]) => (
            <div key={from} className={styles.pair}>
              <span className={styles.old}>{from}</span>
              <span className={styles.name}>{to}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section
        title={`Not in Figma (${gdsOnlyPaths.length})`}
        note="What the service needs and the 1508 file does not hold: the scales behind the text styles, motion, stacking, status colours, chart series, and the aliases of components 1508 did not draw. Built from the same primitives, and each a candidate to enter the Figma file."
      >
        <div className={styles.rows}>
          {GDS_ONLY_GROUPS.map(([group, paths]) => (
            <div key={group} className={styles.row}>
              <span className={styles.meta}>
                <span className={styles.name}>{group}</span>
                <span className={styles.value}>{paths.length} tokens</span>
              </span>
              <span className={styles.wrap}>
                {paths.map((path) => path.slice(group.length + 1)).join(' · ')}
              </span>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};
