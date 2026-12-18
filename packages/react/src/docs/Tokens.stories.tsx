import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import { descriptionOf, gdsOnly, under, v, valueOf } from './data';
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
