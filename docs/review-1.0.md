# Reviewing the 1.0 branch

For Carlos, before anything is pushed. About an hour for the first pass. Everything is local: the branch `feature/gds-1.0-1508` is not on GitHub.

## Open it

```bash
cd gds-ds
```

```bash
pnpm install
```

```bash
pnpm storybook
```

Node 22 is needed (`fnm use 22`). Storybook opens on http://localhost:6006. The toolbar has three switches: **Tool** (the seven tool themes), **Ground** (default, subtle, inverse or tool ground behind the story) and **Language**.

To run every check CI runs: `pnpm verify`.

## What to look at, in order

### 1. Tokens (10 minutes)

In Storybook, **Tokens** (and **Overview** for the architecture):

- **Colour**: the palette is 1508's. Roles are grouped as in Figma (surface, content, line, interactive).
- **Tool themes**: seven tools, the eight roles that change. Compare with the Tool Theme collection in Figma.
- **Layers**: default, inverse, tool ground, and what text goes on each.
- **Type**: the 18 styles, named as in Figma.
- **Deprecated and not in Figma**: the 56 old names and what replaces them; everything in code that Figma lacks.

The numbers behind it: [figma-parity-tokens.md](./figma-parity-tokens.md) (450 of 450 variables, 23 of 23 styles).

### 2. The components next to Figma (30 minutes)

Open the Figma page "↪ components" beside Storybook. For each component, the story named **All variants** (or **Default**) shows what Figma shows. The [component map](./figma-parity.md#component-map) links each one to its Figma node.

Worth a close look, because code had to decide something:

| Component               | Look at                                                                                             |
| ----------------------- | --------------------------------------------------------------------------------------------------- |
| Button                  | The five variants; hover, focus and disabled (not drawn in Figma); `destructive` (not in Figma)     |
| Tag and Badge           | Tag is 1508's; Badge keeps status kinds. Is the split right?                                        |
| Banner and Alert        | Same question: Banner is 1508's, Alert keeps status messages                                        |
| TextField, Select       | The `error` state (not in Figma); 48 high next to a 44 button, as Figma has it                      |
| Steps                   | Switch the Tool: the focus ring on the tool ground; the current step with and without a line        |
| Tooltip                 | Sits above the trigger by default (as 0.1.2); Figma draws it below                                  |
| Dialog                  | Default width is now 520; `modal-lg` is 1040                                                        |
| Tabs, Switch, Radio     | Not in Figma: built as siblings of Steps and Checkbox                                               |
| The team's six          | SegmentedControl, MissingValue, FileUpload, Citation, EvidenceBox, Drawer on the 1.0 tokens         |
| AppShell                | The root is the tool ground, `AppShell.Main` the pane, and the page scrolls. A change for 0.1 users |
| Section cards           | Open without moving their content (Figma grows them 2px); focus on an open card sits outside it     |
| Table                   | Rows tint under the pointer only when `editable`; figures can still align right (`numeric`)         |
| InlineEdit, InlineValue | Leaving the field does not save or cancel: Enter or Save, Escape or Cancel                          |
| ChartCard               | A `figure` with its head as caption; the legend is a part of the card                               |

For each, switch **Ground** to inverse (where the component has `on`) and **Tool** to two other tools.

### 3. The open points for 1508 (10 minutes)

[figma-parity.md, "Open points for 1508"](./figma-parity.md#open-points-for-1508). These are yours to send or to drop. The ones that touch accessibility: the field border contrast, white text on the selected tool item, the focus ring on the Digital Service ground, sector colours under colour blindness.

### 4. The handoff and the rollout (10 minutes)

- [handoff-1.0.md](./handoff-1.0.md) is what developers get. Is anything missing for the teams you know?
- [rollout-1.0.md](./rollout-1.0.md) ends with the five decisions that are yours.

## Try the migration on a prototype

It changes nothing without `--write`:

```bash
node packages/tokens/tools/migrate.mjs /path/to/a/prototype/src
```

The report says which of the three starting points that prototype is at and how much there is to do.

## What was checked before the release

Run on 22 December 2026 against Storybook, every one of the 453 stories:

| Check                   | How                                                                        | Result                                                                                                                                                                                                                                                                               |
| ----------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Renders                 | Each story loaded at 1280, 375 and 320 wide                                | No render error                                                                                                                                                                                                                                                                      |
| No sideways page scroll | Page width against the viewport at 375 and 320                             | Every component fits. What still overflows is a story that sets a fixed width on purpose                                                                                                                                                                                             |
| Keyboard focus          | Real keyboard focus on 661 controls; ring colour against what is behind it | Every control shows focus. 15 rings were under 3:1 on the inverse layer and on tool grounds; all are now a light ring                                                                                                                                                                |
| Accessibility rules     | axe-core 4.14, WCAG 2.0 to 2.2 A and AA and best practices                 | Fixed: the checkbox target in `SelectableSectionCard`, keyboard scrolling of a `Table` that overflows. Left: contrast pairs that Figma delivers below the minimum (listed in [figma-parity.md](./figma-parity.md#open-points-for-1508)) and disabled controls, which have no minimum |
| Tokens                  | `pnpm verify`                                                              | 450 of 450 Figma variables match; contrast pairs the code owns pass on all seven tools                                                                                                                                                                                               |

Findings that are about the stories, not the components: several stories show more than one shell, header or footer on a page, so axe reports repeated landmarks and heading levels there. A real page has one of each.

Two findings left as they are, on purpose: the avatar of `CompactHeader` shows initials and is named by the full name; the data table of a chart is visually hidden while the chart is drawn, so it does not take keyboard focus.

## What has not happened

- The Prototype Lab is not touched.
- In Figma, only the 49 code names were filled. Nothing visual.
- No application has been moved to 1.0.

## After the review

The development team approved the release on 22 December 2026. What a review finds from here goes into a 1.0.x patch through the usual pull request and changeset.
