# Steps

The step row of a tool: one tab per page of the workflow. It sits on the tool ground, above the pane. The current step is taller and takes the colour of the pane, so the two read as one shape.

Figma: `Steps` ([1000:4916](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1000-4916)) and `Step` ([1000:4798](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1000-4798)).

## Anatomy

```
nav.gds-steps[aria-label]
  ol.gds-steps__list
    li.gds-steps__item*
      a.gds-steps__step[aria-current=step][data-current][data-progress][data-signal]
        .gds-steps__row
          .gds-steps__label
          .gds-steps__signal        (default step)
        .gds-steps__meta
          .gds-steps__signal        (current step)
          .gds-steps__status
        .gds-steps__progress
          .gds-steps__done
          .gds-steps__rest
```

The fillets of the current step are its `::before` and `::after`. The first step has no `::before` and the last no `::after`.

## Usage

```tsx
<Steps aria-label="Inventory steps">
  <Steps.Step href="/overview" current status="2 of 4 sections">
    Overview
  </Steps.Step>
  <Steps.Step href="/profile" progress="complete" status="Complete">
    City profile
  </Steps.Step>
  <Steps.Step href="/risk" progress="in-progress" value={50} status="In progress" signal>
    Risk assessment
  </Steps.Step>
  <Steps.Step render={<RouterLink to="/plan" />} progress="not-started" status="Not started">
    Climate action plan
  </Steps.Step>
</Steps>
```

## Props

`Steps` takes the props of `nav`. Give it an `aria-label`.

| `Steps.Step` prop | Values                                                                                         | Default |
| ----------------- | ---------------------------------------------------------------------------------------------- | ------- |
| `children`        | The label. Figma `Label`                                                                       |         |
| `status`          | The line under the label, in a few words. Figma `Status`. The part shows when it is given      |         |
| `current`         | boolean. Figma `State = Current`                                                               | `false` |
| `progress`        | `not-started` `in-progress` `editing` `saved` `complete`. Figma `Progress`. Without it no line |         |
| `value`           | number, 0 to 100. The share done when `progress="in-progress"`                                 | `50`    |
| `signal`          | boolean or string. Figma `Show signal`. A string is the dot's name for assistive technology    | `false` |
| `href`            | Where the step leads                                                                           |         |
| `render`          | An element to render instead of `a`, for example a router link                                 |         |

Figma `Progress = In progress 25% | 50% | 75%` is `progress="in-progress"` with `value={25 | 50 | 75}`. Any share works.

## Tokens

From Figma: `step.default.border`, `step.default.fg`, `step.current.bg`, `step.current.fg`, `step.signal`, `step.signal-border`, `step.padding-x`, `step.padding-top`, `step.padding-bottom`, `step.gap`, `step.radius`, `step.border-width`, `step.progress-width`, `step.progress-gap`, `step.height.default`, `step.height.current`, `steps.gap`.

Text: `type.body-s-strong` for the label, `type.label-s` for the status.

Not in Figma: `steps.border-hover`, `steps.focus-ring`, `steps.signal-size`, `steps.current-rest`.

## Do and don't

- Put the row on the tool ground (`color.surface.tool.base`), directly above the pane. The pane has the colour of the current step (`step.current.bg`, which is `color.surface.default.subtle`), and its top edge starts where the row ends.
- Make exactly one step `current`. It is 6 px taller than the others (`step.height.current` against `step.height.default`), so it reaches the pane while the others stay clear of it.
- Make the row as wide as the pane. A current step in the middle has a fillet on each side. The first and the last step have none on their outer side: their edge runs into the edge of the pane, so square that top corner of the pane (`AppShell.Main joins="start"` or `"end"`).
- Use five to eight steps. They share the width. A label is one line and is cut with an ellipsis, so keep it to three words.
- A default step shows its progress as a line: the done part is 2 px in the text colour, the rest 1 px in the outline colour. For a step in progress, set `value` to the share completed.
- Say the progress in the status too ("Complete", "2 of 4 sections"). The line is decoration for assistive technology.
- Use the attention dot only for a step that needs the user. `progress="editing"` shows it by itself.
- Do not use Steps for views inside one page. That is `Tabs`. Do not use it to choose a year. That is `PeriodSwitch`.

## Accessibility

- The steps move between the pages of a workflow, so they are navigation: a `nav` with an ordered list of links. The current step carries `aria-current="step"`. It is not a tablist: a tablist swaps panels inside one page, keeps one tab stop and moves with the arrow keys, and a screen reader user would expect a panel that is not there. Here each step is a link, reached with Tab and followed with Enter, and it has a URL.
- `aria-label` on `Steps` names the landmark ("Inventory steps").
- A step's name is its label and its status. The attention dot adds "Needs attention", or the string passed in `signal`. The dot that `editing` shows is not named, because the status says it.
- The focus ring takes the text colour of the tool ground (`steps.focus-ring`). The default ring colour equals the ground in the default tool.

## Differences from Figma

- In Figma `Progress` defaults to `Not started`. In code a step without `progress` has no line. The Figma `Steps` examples show the current step that way (the line is hidden there by an override), so both are reachable.
- Figma draws `Editing` and `Saved` only on the current step and the other values only on a default step. In code `current` and `progress` are independent. A current step that is not started or in progress draws the rest of its line in `color.line.border.subtle` (`steps.current-rest`).
- In Figma `Editing` with `Show signal` shows two dots. In code a step shows one.
- The attention dot is 8 px in Figma with no variable. The code uses `steps.signal-size`, an alias of `space.inset.sm` (8 px), because no size role has that value.
- The label keeps the line height of `type.body-s-strong` (20.3 px). Figma rounds it to 20, so a default step is 78.3 px high where Figma shows 78.

## Not in Figma

- Hover. A default step under the pointer takes a full outline (`steps.border-hover`, an alias of `color.content.on-tool.primary`).
- Focus. The ring is the global one in the colour of `steps.focus-ring`.
- Narrow screens. Figma draws the row at 1248 and wider. Under 48rem a step keeps a width of 160 (a fifth of `size.measure.text`) and the row scrolls sideways. No scrollbar is drawn, because it would sit between the row and the pane. `Steps` brings the current step to the middle of the row when the page opens and when another step becomes current. The row never makes its parent wider than the screen.
