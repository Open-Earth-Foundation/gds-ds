# GDS token rules

Rules for the token files of the GCoM Digital Service design system (GDS). Read this before touching any file in `tokens/`.

Since 1.0 the tokens mirror the design system 1508 delivered in Figma (file `Digital Service Prototype`, page "↪ components"): the same names, the same values, the same five collections. `figma/variables.snapshot.json` is the export of that file and `pnpm parity` compares the build with it. The files in `tokens/` are what the code is built from: CSS variables, TypeScript constants and the Highcharts theme are generated from them and never edited by hand.

## 1. Format

- Files follow the W3C Design Tokens format, version 2025.10: every token has `$type` and `$value`, optionally `$description` and `$extensions`. File names end in `.tokens.json`.
- Colors are written as hex strings (`#RRGGBB` or `#RRGGBBAA`). No `rgb()`, `hsl()` or `oklch()` in the files.
- Dimensions use `{ "value": n, "unit": "rem" | "px" }`. Type sizes and spacing are in `rem` (16px base; Figma's px divided by 16). Border widths, radii, shadows, fixed sizes and anything that must not scale with the user's font size are in `px`.
- Line height and letter spacing are plain numbers, multiples of the font size (`1.3` is 130%, `-0.03` is 3% tighter). The build writes letter spacing as `em`, so one value is right at every size.
- Durations are in `ms`. Easing curves are `cubicBezier` arrays. Typography and shadows are composite tokens of the spec's `typography` and `shadow` types.
- References use `{path.to.token}` with dots. A reference may point only one tier down (see §3).
- `$extensions.gds` carries what the format has no field for:
  - `"figma": false` on a token the Figma file does not have (see §6);
  - `"figmaStyle": "Body M"` on a token that stands for a Figma text or effect style;
  - `"textTransform": "uppercase"` on a type style set in capitals.

## 2. Files

```
tokens/
  primitives.tokens.json            # tier 1: raw values. Figma collection "Primitives"
  semantic/
    base.tokens.json                # tier 2, the same for every tool: type, space, size, radius, line width,
                                    # elevation, motion. Figma collection "Semantic Base" and the styles
    color.light.tokens.json         # tier 2, colour roles. Figma collection "Semantic"
    tool/<tool>.tokens.json         # tier 2, the eight roles a tool sets. Figma collection "Tool Theme", one file per mode
  components.tokens.json            # tier 3: Figma collection "Component", one alias per variable
  components/<component>.tokens.json # tier 3: aliases Figma does not have, one file per component
  deprecated.json                   # paths published before, each pointing at its replacement (§7)
figma/
  variables.snapshot.json           # the Figma file as exported: variables, styles, components
  svg/                              # icons, tool icons, status icons and the logo as exported
```

Every file in `semantic/tool/` contains exactly the same set of paths. CI fails the build if one differs.

## 3. Tiers

| Tier         | Files                        | May contain                                                | May reference | Who changes it                                                |
| ------------ | ---------------------------- | ---------------------------------------------------------- | ------------- | ------------------------------------------------------------- |
| 1 Primitives | `primitives`                 | Raw values only                                            | Nothing       | The Figma file; OEF design for the scales Figma does not hold |
| 2 Semantic   | `semantic/*`                 | References into tier 1; composite tokens built from tier 1 | Tier 1 only   | The Figma file; OEF design for gds-only roles, through review |
| 3 Component  | `components`, `components/*` | References into tier 2 only                                | Tier 2 only   | Anyone building a component, through review                   |

The one sentence to remember: **anyone can create an alias, nobody can create a value.** A raw value outside `primitives.tokens.json` fails the build. A tier 3 token that references tier 1 fails the build. A tier 2 token that references tier 3 fails the build.

A component stylesheet reads tier 2 roles and its own tier 3 aliases. It never reads a tier 1 step; the only exceptions are the scales that have no role above them (`z.*`, `opacity.*`).

## 4. Naming

Paths are lower-case, words separated by hyphens inside a segment, segments separated by dots. Digits allowed. No underscores, no camelCase, no abbreviations that are not on the list below. The path is the Figma variable name with dots for slashes: `color/content/default/primary` is `color.content.default.primary`.

```
tier 1   {category}.{scale}.{step}                    color.navy.7   space.4   size.px.44   shadow.1.blur
tier 2   {category}.{role}.{layer or kind}.{step}     color.surface.default.subtle   color.interactive.default.bg-hover
tier 3   {component}.{part}.{property}                button.action.bg-hover   tag.padding-x   step.size
```

Categories. Tier 1: `color`, `font`, `space`, `size`, `radius`, `border`, `shadow`, `blur`, `motion`, `opacity`, `z`. Tier 2: `color`, `type`, `space`, `size`, `radius`, `border`, `elevation`, `blur`, `motion`. A tier 3 path starts with a component name, never with a category. Allowed abbreviations: `bg`, `fg`, `xs`, `sm`, `md`, `lg`, `xl`.

The colour roles, as 1508 named them:

- **Layers.** A role says which ground it is for. `default` is the light ground; `inverse` the dark panels; `highlight` the yellow of the one thing that needs you; `tool` the coloured ground of the tool you are in. What sits on a ground is named after it: `on-inverse`, `on-highlight`, `on-tool`, `on-tool-accent`. There is no dark mode: a dark surface is the inverse layer.
- `color.surface`: `default.base | subtle | emphasized`, `inverse.base | subtle`, `highlight.base`, `tool.base | accent | tint`, `on-tool.selected`, `overlay`.
- `color.content` (text and icons): `default.primary | secondary`, `on-inverse.primary | secondary`, `on-highlight.primary`, `on-tool.primary`, `on-tool-accent.primary`, `highlight`.
- `color.line`: `border.*` outlines a shape (`subtle`, `strong`, `selected`, `active`, and their `on-inverse` and `on-tool` versions), `divider.*` separates content, `focus` is the focus ring.
- `color.interactive`: a group per kind of control, each with `bg`, `bg-hover`, `bg-active`, `fg`. `default` is the primary action, `subtle` the secondary, `highlight` the action that needs you, `on-inverse` and `on-inverse-subtle` the same on dark panels, `item` a row you can press, `field` a field you can edit, `selected` what is chosen, `disabled` what cannot be used.
- `color.status`: `ready` (Figma), and the gds-only `good`, `warning`, `critical`, `info`, `neutral`, each with `bg`, `border`, `fg`, `solid`.
- `color.data`: `sector.*` and `on-sector.*` for the five GPC sectors, `accent` for the tool's colour in a chart, `stipple`; gds-only `categorical.1..8`, `sequential.1..5`, `diverging.*`, `reference`, `axis`, `grid`, `label`, `estimated`.

Type styles are named after the Figma text style, so a designer's style name is the token name: `Body M strong` is `type.body-m-strong`. Elevation is named after the layer it lifts: `elevation.pane`, `input-pane`, `float`, `raised`.

All tiers share one namespace in the build, so a full path exists in exactly one tier. Tier 1 groups are scales (`space.4`, `size.px.44`, `radius.4`, `shadow.1.blur`); tier 2 groups are roles (`space.inset.md`, `size.control.md`, `radius.control`, `elevation.float`). CI fails a path that appears in two tiers.

Output names are derived, never written: CSS `--gds-color-surface-default-subtle`; Figma `color/surface/default/subtle` in the collection of its file; TypeScript `tokens.color.surface.default.subtle`. The `gds` prefix lives in the build config. The WEB code name of a Figma variable is always `var(--gds-<path with hyphens>)`.

## 5. Values and contrast

The values are the Figma file's. A value is never adjusted in code: when something is wrong with one, it is reported (`docs/figma-parity.md`, the list for 1508), fixed in Figma, and arrives here with the next snapshot.

- The neutral scale runs from `color.neutral.0` (white) to `color.neutral.11` (black). Ten hues have 11 steps, 1 the lightest and 11 the darkest: `navy`, `blue`, `green`, `lime`, `yellow`, `red`, `purple`, `orange`, `pink`, `azure`.
- `color.alpha.<hue>-<step>.<percent>` is a ramp step at that opacity: `color.alpha.neutral-1.16` is neutral 1 at 16%.
- The light over the tool ground is `color.surface.ground-sheen.light` and `.dark`. Figma draws it as a layer with no variable, so the two are gds-only and carry its values. `AppShell` paints them when it has `sheen`; a page frame of your own takes the gradient from there.
- A shadow is held the way Figma holds it: one number or colour per variable (`shadow.1.offset-y`, `shadow.1.blur`, `shadow.1.spread`, `shadow.1.color`). Tier 2 `elevation.*` joins them into the shadow a component uses.

Contrast is checked where colours meet: on the pairs of roles a component puts together, and for the tool roles on every tool. Body text on its surface, the label on a filled control, a status `fg` on its `bg`: 4.5:1. Large text, icons, the focus ring and the edge or fill that makes a control recognisable: 3:1. The list is `PAIRS` and `TOOL_PAIRS` in `tools/check.py`; a new role that carries text or an edge is added to it in the same pull request.

A pair that Figma delivers below its minimum is not changed and does not fail the build: it is listed in `AS_DELIVERED` with the reason, printed on every run, and reported to 1508. It leaves the list when Figma fixes it. A gds-only role has no such exemption: it meets its minimum or the build fails.

Chart colours are roles too. The check simulates the three kinds of dichromacy. The gds-only series `color.data.categorical.1` to `.5` must stay a ΔE of 12 apart; series 6 to 8 are reported, because a chart with more than five series carries a second cue anyway (fill, stroke or dash, or direct labels). The five sector colours are Figma's and are reported as delivered.

## 6. Tools, and what Figma does not have

**Tools.** The service is seven tools, each with its colour: `digital-service` (the default), `report`, `inventory`, `plan`, `risk-assessment`, `monitor`, `knowledge`. A tool sets eight roles (`color.surface.tool.*`, `color.surface.on-tool.selected`, `color.content.on-tool.primary`, `color.content.on-tool-accent.primary`, `color.line.border.on-tool`, `color.data.accent`) and nothing else. The build writes everything in `:root` with the default tool, and the values a tool changes under `[data-gds-tool="<id>"]`, which can sit on `<html>` or on any region. Adding a tool is one file in `semantic/tool/` with the same eight paths and one line in `TOOLS` in `build/build.mjs`.

Type, space, size, radius, elevation and motion are the same in every tool. There is no colour mode and no density mode.

**gds-only tokens.** Some things the code needs are not in the Figma file: motion, stacking order, the status colours, the chart series, the font size scale behind the text styles, and the aliases of components 1508 did not draw. Each such token carries `"$extensions": { "gds": { "figma": false } }`. The parity check accepts a token that is not in Figma only when it carries this mark, and the documentation shows it as "not in Figma". A gds-only token follows every other rule in this file.

## 7. Adding, changing, removing

- **A change in Figma** (a new variable, a new value, a new mode): export the snapshot again, change the token files to match, run `pnpm parity`. The pull request shows both.
- **Adding a tier 3 alias Figma does not have**: add it to `components/<component>.tokens.json` with the gds-only mark, in the same pull request as the component that uses it. No design review needed if it references an existing tier 2 role. Expect a one-line question if the role looks wrong.
- **Adding a gds-only tier 2 role**: open a PR with the token, the gds-only mark, and the reason it cannot be expressed with a role Figma has. OEF design reviews, and the role goes on the list for 1508 so that it can enter the Figma file.
- **Adding a tier 1 value**: only from the Figma file, or to a gds-only scale. Never to fix a component.
- **Renaming**: never. Add the new token and move the old path to `deprecated.json`:

  ```json
  "color.text.primary": { "$value": "{color.content.default.primary}", "$deprecated": "Use color.content.default.primary." }
  ```

  The build keeps writing the old CSS name with the replacement's value, lists the old path in `deprecated` and `DeprecatedTokenPath` in `tokens.ts`, and leaves it out of Figma. `gds/no-deprecated-tokens` stops it being written in new code. The file is flat, not a token tree, because an old leaf is often a group now (`color.interactive.default` was a colour and is a group of four). An entry points at one live tier 2 or tier 3 token. It stays for two minor versions; the file's `removeIn` names the release that drops it.

- **Removing**: only after deprecation and a search showing no uses in the front end.
- **Finding old names in an application**: `pnpm exec gds-migrate <folder>` lists deprecated names, names that only the interim brand preview had, removed tier 1 names and dark-mode leftovers; `--write` rewrites the ones with one replacement. It reads `dist/meta.json` and `tools/migration-map.json`, so it follows `deprecated.json`. It exits with 1 while a person is needed, so an application can run it in CI.

Tier 1 is not part of this promise: it is the raw material of the roles, a stylesheet outside this package does not read it, and its steps follow the Figma file.

## 8. Enforcement

CI runs on every PR to `tokens/` and to `packages/react`:

1. Schema check: every token has a valid `$type` and `$value`; references resolve; no cycles.
2. Tier check: tier 3 references tier 2 only; tier 2 references tier 1 only; tier 1 has no references; categories are the ones in §4; a path lives in one tier.
3. Tool parity: every file in `semantic/tool/` has the same paths, and every tool resolves.
4. Color: the neutral scale and every hue are complete and darken; an alpha colour is the ramp step and percentage its name says; the role pairs in §5 meet their contrast on every tool; chart series 1 to 5 stay apart under colour-vision simulation.
5. Deprecated paths: each points at one live tier 2 or 3 token, none is also a live token, and no CSS name published in 0.1.2 for tier 2 or 3 has disappeared.
6. Figma parity (`pnpm parity`): every Figma variable has a token of the same name, type and value or target in every mode; the 18 text styles and 5 effect styles match `type.*`, `elevation.*` and `blur.scrim`; anything in the build that Figma lacks is marked gds-only.
7. Stylelint on `*.module.css`: `gds/no-raw-values` (no literal colour, length, duration or foreign variable), `gds/no-primitive-tokens` (no tier 1 step), `gds/no-deprecated-tokens`.
8. Naming: paths match the grammar in §4.

## 9. Versioning

The token package follows semver. Adding a token is minor. Changing a value is minor when Figma changes it and major when it changes what a role means. Removing or renaming is major, and follows §7.

1.0 is the 1508 design system: tier 2 and tier 3 took the Figma names, every tier 2 and tier 3 path published in 0.1.2 that changed still resolves as a deprecated name until 1.2, dark mode left, the tools came in, and the placeholder ramps and scales of tier 1 were replaced by the Figma primitives under their own names.
