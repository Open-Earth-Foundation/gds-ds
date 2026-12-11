# IconDisc

An icon on a tinted disc, the brand's filled icon style: a 24px icon on a 48px disc of the same hue.

## Anatomy

```
span.gds-icon-disc[data-tone][data-size]
  svg
```

## Props

`tone`: `navy` (default) `blue` `green` `lime` `yellow` `purple` `neutral`. `size`: `lg` (default, 48px with a 24px icon) or `md` (40px with 20px).

## Tokens

`color.tone.<tone>.fill` for the disc and `color.tone.<tone>.fg` for the icon; `size.control.*` and `size.icon.*`; `radius.pill`.

## Do and don't

- The disc is decoration and hidden from assistive technology. Give it an `aria-label` only when the icon says something the text beside it does not.
- The hue is not a status. For good, warning and critical use `Badge` or `Alert`, which carry a word.
