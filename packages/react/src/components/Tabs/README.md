# Tabs

Sections of one page, one visible at a time. Base UI `Tabs`, drawn as the brand's filled tabs: each tab is a block, and the selected one takes the navy fill.

## Anatomy

```
.gds-tabs
  .gds-tabs__list[role=tablist]
    .gds-tabs__tab[data-active][data-disabled]*   (+ .gds-tabs__count)
  .gds-tabs__panel[role=tabpanel]*
```

The selected state is Base UI's `data-active`, kept as is rather than renamed.

## Usage

```tsx
<Tabs.Root defaultValue="a">
  <Tabs.List aria-label="Sectors">
    <Tabs.Tab value="a" count={12}>
      Stationary
    </Tabs.Tab>
    <Tabs.Tab value="b">Transport</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="a">…</Tabs.Panel>
  <Tabs.Panel value="b">…</Tabs.Panel>
</Tabs.Root>
```

## Tokens

`tabs.bg` and `tabs.fg` for a tab, `tabs.bg-hover` under the pointer, `tabs.indicator` (the fill) and `tabs.fg-active` for the selected one, `tabs.radius`, `tabs.padding-x`, `tabs.type`. `tabs.border` is no longer drawn.

## Do and don't

- A tab's label is three words at most and always one line: "Stationary energy", not "Stationary energy and buildings". It never wraps.
- Tabs are for views of the same thing; for navigation between pages use the side nav.
