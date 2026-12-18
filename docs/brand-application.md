# Brand application

> **Superseded on 18 December 2026.** This page records the interim brand that was built from Parallel's PDF guideline before the final design system existed. On 18 December 2026 Carlos Graffi decided that the Figma file 1508 delivered replaces it, and GDS 1.0 is that system as delivered. Three decisions recorded below no longer hold:
>
> 1. **Navy is the primary colour and the colour of text.** In 1.0 text and the primary button are black (`color.content.default.primary`, `button.primary.*`), and each tool has its own colour (`data-gds-tool`).
> 2. **Yellow is the colour of every forward action.** In 1.0 yellow is the one Action that needs the user, at most one per view (`button.action.*`, `color.surface.highlight.base`).
> 3. **One corner, 6px.** In 1.0 corners follow the Figma radius roles (`radius.mark`, `small`, `control`, `container`, `tab`, `pane`, `pill`), and buttons are pills.
>
> Also gone: dark mode (a dark surface is the inverse layer), the blue `strong` button, the workflow badges, `IconDisc`, `StatusNode`, `Backdrop` and the glow tokens. None of these was published. What 1.0 is, and how to move to it, is in [handoff-1.0.md](./handoff-1.0.md) and [figma-parity.md](./figma-parity.md). The rest of this page is kept as the record of how the interim was reached.

The GCoM Digital Service brand guideline from Parallel ("Digital Service Brand, UI style and guidelines", 2026/7, 16 pages) arrived on 30 November 2026. This page records how it was applied, what was decided provisionally, and what is still open.

## It was not a one-file swap

The plan was to replace `packages/tokens/tokens/primitives.tokens.json` and nothing else. The guideline does not have the shape that plan assumed:

| The plan assumed                                  | The guideline gives                                                       |
| ------------------------------------------------- | ------------------------------------------------------------------------- |
| 12 steps per hue with a job per step (solid at 9) | 11 steps per hue, evenly darkening, the brand hue at step 6 or 7          |
| A light and a dark ramp per hue                   | Light only; no dark mode                                                  |
| Neutral, blue, green, amber, red                  | Navy, blue, green, lime, yellow, red, purple, orange, pink, ultramarine   |
| One primary action                                | Three: a yellow hero, a blue fill, a navy stroke                          |
| Elevation shadows                                 | Coloured glows and radial gradients, used for data states and backgrounds |

So the brand's ramps went into the primitives exactly as delivered, under the brand's names, and the semantic roles were pointed at them (decision of 30 November 2026, Carlos Graffi). Resampling the ramps into the old 12 slots would have kept the one-file diff and replaced most of GCoM's values with ours.

## What changed (phase 1, values)

- `primitives.tokens.json`: the 121 colour values of pages 2 to 4, read from the PDF's text; Instrument Sans; letter spacing as a multiple of the font size; glow colours, glow blur ratios and glow gradients.
- `semantic/color.light.tokens.json`, `semantic/color.dark.tokens.json`: every role re-pointed. Roles added: `color.surface.page`, `color.text.heading`, `color.interactive.strong.*`, `color.workflow.*`, `color.tone.*`. No path removed or renamed.
- `semantic/base.tokens.json`: display roles at −1% tracking, text and label roles at −0.5%.
- `tools/check.py`: contrast on pairs of roles instead of on ramp steps; a colour-vision check on the chart colours, which this page used to promise and the repository did not have.
- `build/build.mjs`: gradients, font-relative letter spacing, and the font files in `dist/`.
- `packages/react`: figures are tabular everywhere (`styles/base.css`); the showcase pages show the brand ramps. Components that changed or are new are listed in the sections below.

No tier 2 or tier 3 path was removed or renamed, so an app that uses roles and component tokens needs no change. Tier 1 colour paths changed, which makes this a major release.

## Navy is the primary colour, yellow is the action colour

Decision of 1 December 2026, Carlos Graffi, and what the guideline says: navy, blue, green and lime are "the primary brand colours", to be "used above all others"; yellow and red are "additional colours used for actions and status".

- Yellow is on the primary button and nowhere else: `color.interactive.default` (Yellow 6, with Yellow 11 on it) is read by `button.primary` only. It is never a surface, a band behind content or an indicator.
- Navy is everything else that carries the brand: selection, the tab indicator, a checked or hovered checkbox and radio, and an app's accent band all read `color.interactive.selected.*` (White 1 on Navy 7).

Decision of 2 December 2026, Carlos Graffi: yellow is the colour of actions, so a button that moves the reader forward is yellow too, not only the view's main one. The Prototype Lab applies it in its button component: a secondary button whose label ends in a forward arrow takes the action colour; one that opens another app is the blue `strong` button; Cancel, Back, Download and the like stay strokes. `Button` itself is unchanged: `primary` is the yellow one, and a product chooses it for its forward actions.

The guideline's last pages ("Bringing it all together", pp. 11 to 16) are not a reference: they were drawn without the current prototype. Only its specification pages are followed (colours pp. 2 to 4, chart styles p. 5, graphic styles pp. 6 and 7, buttons and badges p. 8, type p. 9, icons p. 10).

The first draft of this change let the tab indicator, the checkbox and radio hover and the Prototype Lab's accent read `color.interactive.default`, as they did before the brand. That painted whole bands yellow. They now read the selected role, which is what they were showing in the first place.

## Corners are 6px

The guideline states one radius, "5px corner radius" (p. 10), and draws every button, tab, status badge, field and card with it; only its small type tags ("TOOL", "CASE STUDY") are pills. GDS takes the one-corner rule and sets it at 6px (decision of 1 December 2026, Carlos Graffi). So `radius.2` is 6px and `radius.control`, `radius.container` and `radius.overlay` all point at it; `button.radius` and `badge.radius` moved from `radius.pill` to `radius.control`. `radius.pill` stays for what is round by nature: switches, radios, the dialog's close button. GDS has no type tag yet; when it gets one, it is the pill.

## The page is off-white, cards are white

The brand's pages are its warm Neutral 1 and what sits on them is White 1. GDS had one role for both, so there is a new one: `color.surface.page` (Neutral 1; in dark the same Navy 11 as `surface.base`). `base.css` and `AppShell` paint it; cards, inputs, dialogs and popovers stay on `color.surface.base`. `color.surface.subtle` is also Neutral 1, so a sidebar or a table header that sits straight on the page is told apart by its border, not its fill.

## Decided provisionally

The guideline's labels and its own drawings disagree in places, and some of its pairs miss WCAG AA for text. Where that happens the role takes the step that passes and fits the ladder; the role's `$description` in the token file says what the guideline showed. All of these wait for Parallel's confirmation.

| Role                            | Guideline says                                         | Guideline draws         | Applied                                       |
| ------------------------------- | ------------------------------------------------------ | ----------------------- | --------------------------------------------- |
| Selected tab                    | White 1 on Navy 7                                      | White on Navy 6         | Navy 7                                        |
| Unselected tab                  | Navy 7 on Navy 2                                       | Navy 7 on Navy 1        | Navy 1, Navy 2 on hover                       |
| Hero button                     | Yellow 11 on Yellow 7                                  | Yellow 11 on Yellow 6   | Yellow 6; Yellow 5 hover, Yellow 7 pressed    |
| Blue button                     | "Blue 7 on Blue 1"                                     | White on Blue 7, 3.8:1  | White on Blue 8, 5.1:1                        |
| Status good                     | Green 6 on Green 2, 3.7:1                              | Lime 7 on Lime 1, 3.5:1 | Green 7 on Green 1, 5.4:1                     |
| Status warning                  | Yellow (p. 3), Orange 9 on Orange 1 (p. 8), 3.4:1      | Orange                  | Orange 10 on Orange 1, 5.7:1                  |
| Status critical                 | Red 9 on Red 2                                         | Red 9 on Red 1          | Red 9 on Red 1, 7.5:1                         |
| Status info                     | Purple 7 on Purple 1 (purple is "charts only" on p. 4) | same                    | Purple 7 on Purple 1; the AI marker follows   |
| Secondary text                  | not stated                                             | Navy 5, 4.4:1 on page   | Navy 6; Navy 5 is tertiary                    |
| Letter spacing                  | −1 display, −0.5 text, no unit                         |                         | Percent of the font size                      |
| Minimum sizes                   | Display 16px, text 24px                                | Body near 14 to 16px    | Not applied; GDS's scale stays                |
| Glow blur                       | "15%" and "100%"                                       | See below               | Measured from the drawings                    |
| Strokes of 0.25, 0.5 and 0.75px | as written                                             |                         | 1px; thinner lines do not render reliably     |
| Chart colours                   | Eight, purple first of the secondaries                 | Five on the chart page  | All eight in order; five without a second cue |

Known and accepted for now: white text on the solid warning badge is 3.6:1 (it was 3.1:1 before the brand); the yellow button is 1.5:1 against a white surface, so it is carried by its label and not its edge.

## Headings, the blue button, tabs and workflow statuses

- **Headings are navy.** `color.text.heading` (Navy 7) is read by card and dialog titles, the page title and key figures. Body text is Navy 7 too (`color.text.primary`): the guideline keeps its black and grey scale for backgrounds, card fills and surfaces (p. 3) and sets its type specimen in navy (p. 9), and black body text beside navy headings read as a brand half applied.
- **The blue button.** The guideline's second call to action is `Button variant="strong"`, on `color.interactive.strong.*`. The guideline draws white on Blue 7, which is 3.8:1; it is Blue 8, 5.1:1.
- **Tabs are filled.** A tab is a block (Navy 7 on Navy 1) and the selected one takes the navy fill with white text. The underline and its sliding indicator are gone, and with them the one place a component read a tier 1 radius.
- **Workflow statuses.** `Badge kind="draft" | "working" | "ready"` is the guideline's outlined, upper-case status, on `color.workflow.*`. Draft and Working are one step darker than the guideline says (Yellow 10, Blue 8), because Yellow 9 and Blue 7 are 3.5:1 on the page.
- **Icons on a disc.** `IconDisc` is the guideline's filled icon style: a 24px icon on a 48px disc of the same hue.

## Tones

A status node, an icon disc and a backdrop are each drawn in one of the brand's hues. `color.tone.<tone>.*` gives each hue the same five parts: `tint` (step 1, a node's fill), `fill` (step 2, the disc behind an icon), `fg` (text and icon, the first step that is 4.5:1 on the tint and on the page), `line` (the brand hue, an outline) and `glow` (the brand hue at 40%). Tones: navy, blue, green, lime, yellow, purple, and neutral for something with nothing to report.

## Glows and gradients

The brand's shadows are not elevation. They are a colour with no offset, used to say "growth, scale or completion" on a data node and as decoration on backgrounds. They are built from tokens and CSS, never from an image:

| Element           | Guideline                                                | Built as                                                               | Component              |
| ----------------- | -------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------- |
| Data node glow    | Shadow in hue 6 or 7 at 40%, no offset, blur "15%"       | `box-shadow: 0 0 calc(<size> * var(--gds-glow-blur-node)) <tone.glow>` | `StatusNode`           |
| Tinted node       | Fill hue 1, stroke hue 6, the same shadow                | the same, on `tone.tint` with a border in `tone.line`                  | `StatusNode` highlight |
| Stagnant, pending | A solid stroke; a dashed stroke                          | a border in `tone.line`, solid or dashed                               | `StatusNode`           |
| Background halo   | Neutral 1 disc, shadow in hue 5 or 6 at 40%, blur "100%" | `color.surface.page` and the same shadow with `--gds-glow-blur-halo`   | `Backdrop.Halo`        |
| Background glow   | Radial gradient in hue 5 or 6, opacity 100 to 0%         | `radial-gradient(closest-side, var(--gds-glow-gradient-<tone>))`       | `Backdrop.Glow`        |
| Rings             | 1px dashed circles                                       | borders: `1px dashed`, `border-radius` pill                            | `Backdrop.Rings`       |

The blur percentages are not a unit a browser (or Figma) has, and the file was made in Illustrator. Measured on the guideline's own pages: an 83px node's glow reaches about 50px past its edge, which is a blur of 0.55 times the diameter; the 730px halo's is 0.3 times. The radial glow peaks near 70% opacity and eases out as (1 − r)^1.5. Those measurements are the token values until Parallel sends the real ones.

**Where the backdrop goes.** The guideline's own pages put a halo, a glow and dashed rings behind the content. In a product that runs under text and figures, and the dashed rings above all get in the way of reading, so the Prototype Lab's brand look keeps decoration inside the hero band: the band is navy (`interactive.selected.bg`, white text) with two glows drawn as background layers, yellow off its top right corner (560px) and blue off its bottom edge (520px). Nothing is drawn behind the page below it. A product places `Backdrop` by the same rule: inside a band or an empty area, clear of the text, never behind a table, a form or a figure.

`StatusNode` has no fill of its own in its plain state: a shadow is only painted outside its box, so the node shows the surface it sits on, as the guideline's Neutral 1 node does on its Neutral 1 page. `Backdrop` keeps to the brand's core colours (yellow first, blue, both greens, navy), is hidden from assistive technology and never takes a click.

## Still to do

- A status node inside a chart: `gds-charts` has no helper for the fill, outline and dashed states yet.
- The brand's stroke icons and its own icon set; GDS still has its seven inline icons.
- A type tag (the guideline's small pills, "TOOL", "CASE STUDY").
- A vector logo.
- Dark mode has not been reviewed by the brand.

## Questions for Parallel

1. The contradictions in the table above: which side is intended?
2. Blur in pixels (or the source file) for the node glow and the halo; the gradient's real stops.
3. Is there a dark mode, or should there be none?
4. Letter spacing: percent, pixels, or Illustrator tracking units?
5. Tabular figures in running text as well as in figures and tables?
6. Hover, pressed, disabled and focus: are our choices from the ramps acceptable?
7. A vector logo. The guideline holds a 318 by 117 pixel image.
8. Lime and orange as chart colours 4 and 6 are nearly identical for a protanope. Reorder, replace, or accept the second-cue rule?

## How it is checked

1. `pnpm check`: tiers, parity, naming, the brand ramps, contrast on role pairs in both modes, colour vision on the chart colours.
2. The 121 ramp values in `dist/variables.css` match the guideline's text one for one.
3. Storybook, light and dark, every component.
4. The Prototype Lab, synced from a local build before release, every version in the branded look next to the previous release.
