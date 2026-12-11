# GDS token rules

Rules for the token files of the GCoM Digital Service design system (GDS). Read this before touching any file in `tokens/`. The files are the source of truth; Figma variables, CSS variables, TypeScript constants and the Highcharts theme are generated from them and never edited by hand.

## 1. Format

- Files follow the W3C Design Tokens format, version 2025.10: every token has `$type` and `$value`, optionally `$description`, `$deprecated` and `$extensions`. File names end in `.tokens.json`.
- Colors are written as hex strings (`#RRGGBB` or `#RRGGBBAA`). The build converts to other spaces when an output needs it. No `rgb()`, `hsl()` or `oklch()` in the files.
- Dimensions use `{ "value": n, "unit": "rem" | "px" }`. Type sizes, spacing and line lengths are in `rem` (16px base). Border widths, radii, shadows and anything that must not scale with the user's font size are in `px`.
- Letter spacing is a plain number, like line height: a multiple of the font size (`-0.01` is 1% tighter). The build writes it as `em`, so one value is right at every size.
- Durations are in `ms`. Easing curves are `cubicBezier` arrays. Typography, shadows and gradients are composite tokens of the spec's `typography`, `shadow` and `gradient` types. A gradient token is its list of stops; the component chooses the shape (`radial-gradient(closest-side, var(--gds-gradient-glow-yellow))`).
- References use `{path.to.token}` with dots. A reference may point only one tier down (see §3).

## 2. Files

```
tokens/
  primitives.tokens.json           # tier 1: raw values; the brand's colours and typeface live here
  semantic/
    base.tokens.json               # tier 2, mode-independent: type, space, radius, elevation, motion
    color.light.tokens.json        # tier 2, color roles for light mode
    color.dark.tokens.json         # tier 2, color roles for dark mode; same paths as light
  components.tokens.json           # tier 3: aliases into tier 2 only
```

`color.light` and `color.dark` must contain exactly the same set of paths. CI fails the build if a path exists in one and not the other.

## 3. Tiers

| Tier         | File         | May contain                                                | May reference | Who changes it                                       |
| ------------ | ------------ | ---------------------------------------------------------- | ------------- | ---------------------------------------------------- |
| 1 Primitives | `primitives` | Raw values only                                            | Nothing       | Brand application; OEF design when a ramp is missing |
| 2 Semantic   | `semantic/*` | References into tier 1; composite tokens built from tier 1 | Tier 1 only   | OEF design, with a written reason, through review    |
| 3 Component  | `components` | References into tier 2 only                                | Tier 2 only   | Anyone building a component, through review          |

The one sentence to remember: **anyone can create an alias, nobody can create a value.** A raw value outside `primitives.tokens.json` fails the build. A tier 3 token that references tier 1 fails the build. A tier 2 token that references tier 3 fails the build.

## 4. Naming

Paths are lower-case, words separated by hyphens inside a segment, segments separated by dots. Digits allowed. No underscores, no camelCase, no abbreviations that are not on the list below.

Grammar by tier:

```
tier 1   {category}.{scale}.{step}                  color.navy.7   font.size.300   space.4
tier 2   {category}.{role}.{emphasis}.{state?}       color.surface.subtle    color.interactive.default.hover
tier 3   {component}.{part}.{property}.{state?}      button.primary.bg.hover   table.row.striped.bg
```

Allowed categories: `color`, `font`, `space`, `size`, `radius`, `border`, `shadow`, `gradient`, `motion`, `opacity`, `z`. Allowed abbreviations: `bg`, `fg`, `sm`, `md`, `lg`, `xl`, `xs`.

Every ladder in tier 2 uses the same emphasis words, in the same order, so that a reader knows what "subtle" means everywhere:

- surfaces: `page`, `base`, `subtle`, `muted`, `emphasized`, `inverse`, `overlay`
- text and icons: `primary`, `heading` (text only), `secondary`, `tertiary`, `disabled`, `inverse`, `link`
- borders: `subtle`, `default`, `strong`, `focus`
- interactive: `default`, `hover`, `active`, `disabled`, plus `strong.*` for a filled action that is not the main one, `subtle.*` for secondary controls and `selected.*` for what is chosen, plus `fg` for what sits on top
- status: `good`, `warning`, `critical`, `info`, each with `bg`, `border`, `fg`, `solid`
- workflow: `draft`, `working`, `ready`: where a piece of work stands, one colour each
- tone: `navy`, `blue`, `green`, `lime`, `yellow`, `purple`, `neutral`, each with `tint`, `fill`, `fg`, `line`, `glow`
- data: `categorical.1..8`, `sequential.1..5`, `diverging.negative | neutral | positive`, `reference`, `axis`, `grid`

All tiers share one namespace in the build, so a full path exists in exactly one tier. Tier 1 groups are scales (`space.4`, `size.px.40`, `radius.2`, `shadow.1`); tier 2 groups are roles (`space.inset.md`, `size.control.md`, `radius.control`, `elevation.raised`, `glow.blur.node`). CI fails a path that appears in two tiers.

Output names are derived, never written: CSS `--gds-color-surface-subtle`; Figma `color/surface/subtle` in the collection of its tier; TypeScript `tokens.color.surface.subtle`. The `gds` prefix lives in the build config.

## 5. Brand ramps and contrast

The color primitives are the GCoM Digital Service brand, exactly as its guideline gives them (Parallel, 2026/7, pp. 2 to 4), under the brand's own names so that "Navy 7" in the guideline, in Figma and in code is the same thing: `color.navy.7`.

- Ten hues of 11 steps, 1 the lightest and 11 the darkest: `navy`, `blue`, `green`, `lime` (core); `yellow`, `red` (action and status); `purple`, `orange`, `pink`, `ultramarine` (charts). The brand hue sits at step 6 or 7 and is marked "Brand hue" in the file.
- The neutral family as the brand names it: `white.1`, `neutral.1` and `.2`, `grey.1` to `.6`, `black.1` and `.2`.
- `color.alpha`: scrims, and the brand's glow colours, each a ramp step at `opacity.glow` (40%), named `hue-step`.

A value in these ramps is never adjusted. When a pair the guideline shows does not meet contrast, the role moves to the next step that does, and the role's `$description` says what the guideline showed.

Because the steps of a brand ramp have no fixed job, contrast is checked where colors meet: on the pairs of roles a component puts together, in both modes. Body text on its surface, a status `fg` on its `bg`, the label on a filled control: 4.5:1. Large text, icons, the focus ring and a solid fill against the surface: 3:1. The list is `PAIRS` in `tools/check.py`; a new role that carries text or an edge is added to it in the same pull request.

Chart colors are roles too (`color.data.categorical.1` to `.8`), pointing at the brand hues in the guideline's order. The check simulates the three kinds of dichromacy and fails if any two of series 1 to 5 come closer than a ΔE of 12. Series 6 to 8 are reported and not enforced: lime and orange nearly merge for a protanope, so a chart with more than five series carries a second cue (fill, stroke or dash, or direct labels).

## 6. Modes

Only color roles have modes. The primitives have none: `color.light` and `color.dark` define the same roles on different steps of the same ramps. The guideline has no dark mode, so the dark roles are ours and are marked as not reviewed by the brand. The build emits one CSS variable set per mode, switched by `[data-theme="dark"]` and `prefers-color-scheme`, and one Figma mode per file. Type, space, radius, elevation and motion are the same in both modes. Density modes (compact tables) are not in v1; if they come, they follow the same pattern as color modes.

## 7. Adding, changing, removing

- **Adding a tier 3 alias**: open a PR with the alias and the component that uses it. No design review needed if it references an existing tier 2 token. Expect a one-line question if the role looks wrong.
- **Adding a tier 2 role or step**: open a PR with the token, its value in both modes, and the reason it cannot be expressed with an existing ladder. OEF design reviews. Adding a step to a ladder means adding it to every ladder of that kind, or explaining why not.
- **Adding a tier 1 value**: only during brand application, or when a ramp is missing a hue the brand defines. Never to fix a component.
- **Renaming**: never. Add the new token, mark the old one `"$deprecated": "Use color.surface.subtle"`, keep it for two minor versions, then remove.
- **Removing**: only after deprecation and a search showing no uses in the front end.

## 8. Enforcement

CI runs on every PR to `tokens/` and to `packages/react`:

1. Schema check: every token has a valid `$type` and `$value`; references resolve; no cycles.
2. Tier check: tier 3 references tier 2 only; tier 2 references tier 1 only; tier 1 has no references.
3. Mode parity: light and dark color files have identical path sets.
4. Color: every hue has its 11 steps, darkening; a glow is a ramp step at `opacity.glow`; the role pairs in §5 meet their contrast in both modes; chart series 1 to 5 stay apart under color-vision simulation.
5. Stylelint on `*.module.css`: any literal color, any `px`/`rem` length outside `0`, `1px` and `100%`, any `font-size` or `font-family` literal, and any `var(--…)` not starting with `--gds-` fails.
6. Naming: paths match the grammar in §4.

## 9. Versioning

The token package follows semver. Adding a token is minor. Changing a value is minor when it is a brand or placeholder change and major when it changes a ladder's meaning. Removing or renaming is major. Applying the GCoM brand is the 1.0 release: tier 2 and tier 3 paths did not change, but the placeholder ramps left tier 1 and the brand's came in under their own names.
