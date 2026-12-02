import type { Meta, StoryObj } from '@storybook/react-vite';
import { composeStories } from '@storybook/react-vite';
import type { ComponentType, ReactNode } from 'react';
import { Fragment, createContext, useContext, useEffect, useRef, useState } from 'react';
import colorDark from '@open-earth-foundation/gds-tokens/tokens/semantic/color.dark.tokens.json';
import colorLight from '@open-earth-foundation/gds-tokens/tokens/semantic/color.light.tokens.json';
import baselineCss from '../../.storybook/baseline-0.1.2.css?raw';
import * as AlertStories from '../components/Alert/Alert.stories';
import * as BadgeStories from '../components/Badge/Badge.stories';
import * as ButtonStories from '../components/Button/Button.stories';
import * as CardStories from '../components/Card/Card.stories';
import * as CheckboxStories from '../components/Checkbox/Checkbox.stories';
import * as IconDiscStories from '../components/IconDisc/IconDisc.stories';
import * as KeyFigureStories from '../components/KeyFigure/KeyFigure.stories';
import * as RadioGroupStories from '../components/RadioGroup/RadioGroup.stories';
import * as StatusNodeStories from '../components/StatusNode/StatusNode.stories';
import * as SwitchStories from '../components/Switch/Switch.stories';
import * as TableStories from '../components/Table/Table.stories';
import * as TabsStories from '../components/Tabs/Tabs.stories';
import * as TextFieldStories from '../components/TextField/TextField.stories';
import { Button } from '../components/Button/Button';
import { Dialog } from '../components/Dialog/Dialog';
import { Tooltip, TooltipProvider } from '../components/Tooltip/Tooltip';
import { join } from '../utils';
import { under, v } from './data';
import styles from './Compare.module.css';

/**
 * A review aid: colour scales, colour roles, type roles and every component, with the tokens of GDS 0.1.2 next to the GCoM brand.
 * The stories are the components' own, so a new story or component shows up here once it is listed below.
 */

type Stories = Record<string, ComponentType>;
const FIRST = ['Default', 'Primary', 'Strong', 'Secondary', 'Ghost', 'Destructive'];
const rank = (name: string) => (FIRST.includes(name) ? FIRST.indexOf(name) : FIRST.length);
const inOrder = (stories: Stories) =>
  Object.entries(stories).sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b));
const words = (name: string) =>
  name.replace(/([a-z])([A-Z])/g, (_, a: string, b: string) => `${a} ${b.toLowerCase()}`);

/**
 * Components that render in place: both versions sit in the page, each in its own token scope.
 * `added` lists what the brand brought (a whole component, or some of its stories): 0.1.2 has nothing to show for
 * those. `note` says when the shape itself changed, because the left side can only show 0.1.2's colours.
 */
const INLINE: { name: string; stories: Stories; added?: true | string[]; note?: string }[] = [
  {
    name: 'Button',
    stories: composeStories(ButtonStories) as unknown as Stories,
    added: ['Strong'],
  },
  {
    name: 'Badge',
    stories: composeStories(BadgeStories) as unknown as Stories,
    added: ['Workflow'],
  },
  { name: 'Alert', stories: composeStories(AlertStories) as unknown as Stories },
  { name: 'Card', stories: composeStories(CardStories) as unknown as Stories },
  { name: 'Checkbox', stories: composeStories(CheckboxStories) as unknown as Stories },
  { name: 'RadioGroup', stories: composeStories(RadioGroupStories) as unknown as Stories },
  { name: 'Switch', stories: composeStories(SwitchStories) as unknown as Stories },
  { name: 'TextField', stories: composeStories(TextFieldStories) as unknown as Stories },
  {
    name: 'Tabs',
    stories: composeStories(TabsStories) as unknown as Stories,
    note: 'Tabs were underlined in 0.1.2. The left side shows the filled shape in 0.1.2 colours.',
  },
  { name: 'Table', stories: composeStories(TableStories) as unknown as Stories },
  { name: 'KeyFigure', stories: composeStories(KeyFigureStories) as unknown as Stories },
  { name: 'IconDisc', stories: composeStories(IconDiscStories) as unknown as Stories, added: true },
  {
    name: 'StatusNode',
    stories: composeStories(StatusNodeStories) as unknown as Stories,
    added: true,
  },
];

/** Overlays leave their place in the page and the shell fills a window, so each side is the story in a frame. */
const FRAMED: {
  name: string;
  wide?: boolean;
  added?: true;
  rows: { label: string; id: string }[];
}[] = [
  {
    name: 'Backdrop',
    wide: true,
    added: true,
    rows: [
      { label: 'Landing', id: 'shell-backdrop--landing' },
      { label: 'Shapes', id: 'shell-backdrop--shapes' },
    ],
  },
  { name: 'Dialog', rows: [{ label: 'Open', id: 'review-brand-before-and-after--dialog-open' }] },
  { name: 'Tooltip', rows: [{ label: 'Open', id: 'review-brand-before-and-after--tooltip-open' }] },
  {
    name: 'AppShell',
    wide: true,
    rows: [
      { label: 'With content', id: 'shell-appshell--with-content' },
      { label: 'Blank canvas', id: 'shell-appshell--blank-canvas' },
      { label: 'Login', id: 'shell-appshell--login' },
    ],
  },
];

// ---- Tokens: colour scales, colour roles and type, 0.1.2 next to the brand ----

/** The variables GDS 0.1.2 defined: the first block of its token file (what follows it there are stand-ins). */
const BASELINE = new Set(
  /\{([^}]*)\}/.exec(baselineCss)?.[1]?.match(/--gds-[a-z0-9-]+(?=\s*:)/g) ?? [],
);
const cssName = (path: string) => `--gds-${path.replaceAll('.', '-')}`;

/** Every ramp step a role points at, read from the token source. */
const refs = (tree: unknown, out = new Set<string>()): Set<string> => {
  if (tree && typeof tree === 'object')
    for (const [key, value] of Object.entries(tree)) {
      const ref =
        key === '$value' && typeof value === 'string' ? /^\{(.+)\}$/.exec(value)?.[1] : null;
      if (ref) out.add(ref);
      else refs(value, out);
    }
  return out;
};
const USED_LIGHT = refs(colorLight);
const USED_DARK = refs(colorDark);

const hex = (rgb: string) => {
  const [r = 0, g = 0, b = 0, a = 1] = (rgb.match(/[\d.]+/g) ?? []).map(Number);
  const h = (n: number) => Math.round(n).toString(16).padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}${a < 1 ? h(a * 255) : ''}`;
};
/** The colour mode the page is shown in: a resolved value is read again when it changes. */
const Theme = createContext('light');
/** What the browser resolved for an element, read once it is drawn, so both sides report the same way. */
function useComputed<T extends HTMLElement>(read: (style: CSSStyleDeclaration) => string) {
  const ref = useRef<T>(null);
  const theme = useContext(Theme);
  const [value, setValue] = useState('');
  useEffect(() => {
    if (ref.current) setValue(read(getComputedStyle(ref.current)));
  }, [read, theme]);
  return [ref, value] as const;
}
const readColor = (style: CSSStyleDeclaration) => hex(style.backgroundColor);
const readType = (style: CSSStyleDeclaration) => {
  const px = (value: string) => `${Math.round(parseFloat(value) * 10) / 10}px`;
  const spacing = style.letterSpacing === 'normal' ? '0' : px(style.letterSpacing);
  return `${style.fontFamily.split(',')[0]!.replaceAll('"', '')} · ${style.fontWeight} · ${px(style.fontSize)} / ${px(style.lineHeight)} · spacing ${spacing}`;
};

/** One ramp as a strip: its steps, numbered, with a mark on each step a role uses. */
function Ramp({
  name,
  steps,
}: {
  name: string;
  steps: { label: string; css: string; path?: string }[];
}) {
  return (
    <div className={styles.ramp}>
      <span className={styles.rampName}>{name}</span>
      <div className={styles.steps}>
        {steps.map(({ label, css, path }) => (
          <span key={css} className={styles.step} title={css}>
            <span className={styles.stepColor} style={{ background: `var(${css})` }} />
            <span className={styles.stepLabel}>
              {label}
              {path && (USED_LIGHT.has(path) ? ' ●' : USED_DARK.has(path) ? ' ○' : '')}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
const brandRamp = (hue: string) =>
  under(`color.${hue}`).map((path) => ({
    label: path.split('.').pop()!,
    css: cssName(path),
    path,
  }));
const baselineRamp = (hue: string) =>
  Array.from({ length: 12 }, (_, i) => ({
    label: String(i + 1),
    css: `--gds-color-${hue}-light-${i + 1}`,
  })).filter((step) => BASELINE.has(step.css));

/** Scales side by side. The two releases do not have the same hues, so a row is a family, not a name. */
const SCALES: { name: string; baseline: string[]; brand: string[] }[] = [
  { name: 'Neutrals', baseline: ['neutral'], brand: ['white', 'neutral', 'grey', 'black'] },
  { name: 'Navy', baseline: [], brand: ['navy'] },
  { name: 'Blue', baseline: ['blue'], brand: ['blue'] },
  { name: 'Green', baseline: ['green'], brand: ['green'] },
  { name: 'Lime', baseline: [], brand: ['lime'] },
  { name: 'Amber, yellow', baseline: ['amber'], brand: ['yellow'] },
  { name: 'Orange', baseline: [], brand: ['orange'] },
  { name: 'Red', baseline: ['red'], brand: ['red'] },
  { name: 'Purple', baseline: [], brand: ['purple'] },
  { name: 'Pink', baseline: [], brand: ['pink'] },
  { name: 'Ultramarine', baseline: [], brand: ['ultramarine'] },
];

function Role({ path, missing }: { path: string; missing?: boolean }) {
  const [ref, value] = useComputed<HTMLSpanElement>(readColor);
  return (
    <div className={styles.role}>
      {missing ? (
        <span className={join(styles.roleChip, styles.roleNone)} />
      ) : (
        <span ref={ref} className={styles.roleChip} style={{ background: v(path) }} />
      )}
      <span className={styles.roleName}>{path.replace(/^color\./, '')}</span>
      <span className={styles.roleValue}>{missing ? 'not in 0.1.2' : value}</span>
    </div>
  );
}
const ROLE_GROUPS = [
  'surface',
  'text',
  'icon',
  'border',
  'interactive',
  'status',
  'workflow',
  'tone',
  'data',
  'ai',
];

function TypeRole({ path, text }: { path: string; text: string }) {
  const [ref, meta] = useComputed<HTMLSpanElement>(readType);
  return (
    <div className={styles.type}>
      <span className={styles.typeMeta}>
        {path.replace(/^type\./, '')} · {meta}
      </span>
      <span
        ref={ref}
        className={styles.typeText}
        style={{ font: v(path), letterSpacing: v(`${path}.letter-spacing`) }}
      >
        {text}
      </span>
    </div>
  );
}
const TYPE_GROUPS = ['display', 'text', 'label', 'numeric', 'code'];

/** A row of the page: its name, the 0.1.2 cell and the brand cell. */
const Pair = ({
  name,
  baseline,
  brand,
}: {
  name: string;
  baseline: ReactNode;
  brand: ReactNode;
}) => (
  <>
    <p className={styles.name}>{name}</p>
    <div className={join(styles.cell, styles.block, 'gds-baseline')}>{baseline}</div>
    <div className={join(styles.cell, styles.block)}>{brand}</div>
  </>
);
const none = <span className={styles.absent}>Not in 0.1.2</span>;

function Tokens() {
  return (
    <>
      <h2 id="Colour scales" className={styles.component}>
        Colour scales
      </h2>
      <p className={styles.note}>
        The raw steps the roles point at. 0.1.2 had five hues of twelve steps; the brand has ten of
        eleven and a neutral family, exactly as its guideline gives them. ● a role uses this step in
        light mode, ○ only in dark mode, no mark: in the palette, not used by any role yet.
      </p>
      {SCALES.map(({ name, baseline, brand }) => (
        <Pair
          key={name}
          name={name}
          baseline={
            baseline.length
              ? baseline.map((hue) => <Ramp key={hue} name={hue} steps={baselineRamp(hue)} />)
              : none
          }
          brand={brand.map((hue) => (
            <Ramp key={hue} name={hue} steps={brandRamp(hue)} />
          ))}
        />
      ))}

      <h2 id="Colour roles" className={styles.component}>
        Colour roles
      </h2>
      <p className={styles.note}>
        What components read. The same role on both sides, with the value each release gives it.
      </p>
      {ROLE_GROUPS.map((group) => {
        const paths = under(`color.${group}`);
        return (
          <Pair
            key={group}
            name={group}
            baseline={paths.map((path) => (
              <Role key={path} path={path} missing={!BASELINE.has(cssName(path))} />
            ))}
            brand={paths.map((path) => (
              <Role key={path} path={path} />
            ))}
          />
        );
      })}

      <h2 id="Typography" className={styles.component}>
        Typography
      </h2>
      <p className={styles.note}>
        Each type role in both releases, with what the browser resolves: typeface, weight, size,
        line height and letter spacing.
      </p>
      {TYPE_GROUPS.map((group) => {
        const text = group === 'numeric' ? '1,204,000 tCO2e' : 'Greenhouse gas inventory';
        const list = under(`type.${group}`)
          .filter((path) => path.split('.').length === 3)
          .map((path) => <TypeRole key={path} path={path} text={text} />);
        return <Pair key={group} name={group} baseline={list} brand={list} />;
      })}
    </>
  );
}

const frame = (id: string, tokens: 'baseline' | 'brand', theme: string) =>
  `iframe.html?id=${id}&viewMode=story&globals=tokens:${tokens};theme:${theme}`;

function Page({ theme }: { theme: string }) {
  const names = [
    'Colour scales',
    'Colour roles',
    'Typography',
    ...[...INLINE, ...FRAMED].map((c) => c.name),
  ];
  return (
    <Theme.Provider value={theme}>
      <div className={styles.root}>
        <header className={styles.head}>
          <h1 className={styles.title}>Before and after the brand</h1>
          <p className={styles.lede}>
            Colour, type and every component, with the tokens of GDS 0.1.2 on the left and the GCoM
            brand on the right. The components are the same; only the tokens differ.
          </p>
          <ul className={styles.nav}>
            {names.map((name) => (
              <li key={name}>
                <a href={`#${name}`}>{name}</a>
              </li>
            ))}
          </ul>
        </header>

        <div className={styles.grid}>
          <div className={styles.cols}>
            <p className={styles.col}>What</p>
            <p className={styles.col}>GDS 0.1.2</p>
            <p className={styles.col}>GCoM brand</p>
          </div>

          <Tokens />

          {INLINE.map(({ name, stories, added, note }) => (
            <Fragment key={name}>
              <h2 id={name} className={styles.component}>
                {name}
                {added === true && <span className={styles.tag}>New with the brand</span>}
              </h2>
              {note && <p className={styles.note}>{note}</p>}
              {inOrder(stories).map(([story, Story]) => (
                <Fragment key={story}>
                  <p className={styles.name}>{words(story)}</p>
                  {added === true || added?.includes(story) ? (
                    <div className={join(styles.cell, styles.none, 'gds-baseline')}>
                      Not in 0.1.2
                    </div>
                  ) : (
                    <div className={join(styles.cell, 'gds-baseline')}>
                      <Story />
                    </div>
                  )}
                  <div className={styles.cell}>
                    <Story />
                  </div>
                </Fragment>
              ))}
            </Fragment>
          ))}

          {FRAMED.map(({ name, wide, added, rows }) => (
            <Fragment key={name}>
              <h2 id={name} className={styles.component}>
                {name}
                {added && <span className={styles.tag}>New with the brand</span>}
              </h2>
              {rows.map(({ label, id }) => (
                <Fragment key={id}>
                  <p className={styles.name}>{label}</p>
                  {(['baseline', 'brand'] as const).map((tokens) =>
                    added && tokens === 'baseline' ? (
                      <div key={tokens} className={join(styles.cell, styles.none, 'gds-baseline')}>
                        Not in 0.1.2
                      </div>
                    ) : (
                      <div
                        key={tokens}
                        className={join(styles.cell, styles.frame, wide && styles.wide)}
                      >
                        <iframe
                          loading="lazy"
                          src={frame(id, tokens, theme)}
                          title={`${name}, ${label}, ${tokens === 'brand' ? 'GCoM brand' : 'GDS 0.1.2'}`}
                        />
                      </div>
                    ),
                  )}
                </Fragment>
              ))}
            </Fragment>
          ))}
        </div>
      </div>
    </Theme.Provider>
  );
}

const meta = {
  title: 'Review/Brand before and after',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const AllComponents: Story = {
  render: (_args, { globals }) => <Page theme={String(globals.theme ?? 'light')} />,
};

/** Shown open inside the page above; not listed in the sidebar. */
export const DialogOpen: Story = {
  tags: ['!dev'],
  parameters: { layout: 'centered' },
  render: () => (
    <Dialog.Root defaultOpen>
      <Dialog.Trigger render={<Button variant="destructive" />}>Delete inventory</Dialog.Trigger>
      <Dialog.Popup
        title="Delete the 2024 inventory?"
        description="This removes 43 entries and their evidence. It cannot be undone."
        footer={
          <>
            <Dialog.Close render={<Button variant="secondary" />}>Keep it</Dialog.Close>
            <Dialog.Close render={<Button variant="destructive" />}>Delete</Dialog.Close>
          </>
        }
      />
    </Dialog.Root>
  ),
};

/** Shown open inside the page above; not listed in the sidebar. */
export const TooltipOpen: Story = {
  tags: ['!dev'],
  parameters: { layout: 'centered' },
  render: () => (
    <TooltipProvider>
      <Tooltip open content="Scope 2 uses the 2024 national grid factor.">
        <Button variant="secondary">Grid factor</Button>
      </Tooltip>
    </TooltipProvider>
  ),
};
