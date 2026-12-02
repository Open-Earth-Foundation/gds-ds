# StatusNode

A round marker for one point in a set (a year, a step, a pillar) that shows where it stands by how it is drawn. This is the brand's chart style for status and progress.

## Anatomy

```
span.gds-status-node[data-tone][data-state][data-size]
  .gds-status-node__disc
    .gds-status-node__value
    .gds-status-node__caption?      (md and lg)
  .gds-status-node__below?          (the caption under the node: small nodes, or captionPlacement="below")
```

## Props

`state`: `complete` (default): a glow around the node, for growth, scale or completion. `highlight`: the same on a tint with an outline, for the one to look at. `stagnant`: an outline only. `pending`: a dashed outline, for pending or being worked on.

`tone`: `navy` (default) `blue` `green` `lime` `yellow` `purple` `neutral`. `size`: `sm` (48px) `md` (108px, default) `lg` (144px). `caption`: a word or two. `captionPlacement`: `inside` (default) or `below`; a small node always has it below.

## Tokens

`color.tone.<tone>.tint`, `.fg`, `.line`, `.glow`; `glow.blur.node`; `border.default`; `radius.pill`; `type.display.*`, `type.label.overline`.

The glow is built, not drawn: `box-shadow: 0 0 <size × glow.blur.node> <tone.glow>`, which is the guideline's shadow (the hue at 40%, no offset) with a blur that follows the node's size. The disc has no fill, so it shows the surface it sits on.

## Do and don't

- A caption inside the node is ten characters at most ("Carried in", "No report"). A longer one ends in an ellipsis there, so give it `captionPlacement="below"`. The value is four or five characters: a year, a count.
- Always give a caption, or put a label beside the node. The way a node is drawn repeats what the caption says; it never says it alone.
- Use `neutral` with `stagnant` for a point with nothing to report.
- A node is not a button.
