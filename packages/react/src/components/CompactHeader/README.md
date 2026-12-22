# CompactHeader

The slim bar that takes the place of `TopBar` and `Steps` once the page has scrolled: the tool, the steps as one row of segments, the tool switcher and the avatar.

Figma: `Compact header` ([1174:492](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1174-492)) and its part `Compact header / Segment` ([1174:363](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1174-363)).

## Anatomy

```
header.gds-compact-header
  .gds-compact-header__brand                 (an `a` with `homeHref`)
    svg.gds-tool-icon[data-tone=light][data-size=sm]
    .gds-compact-header__name
  nav.gds-compact-header__nav[aria-label]
    ol.gds-compact-header__list
      li.gds-compact-header__item*
        a.gds-compact-header__segment[data-current][aria-current=step]
          .gds-compact-header__label
  .gds-compact-header__utils
    .gds-compact-header__switcher            (the tool switcher you pass)
    .gds-compact-header__avatar[role=img]    (an `a` with `account.href`)
```

## Usage

The component is the bar. It does not listen to scroll and it does not position itself: the application does both.

```tsx
const [slim, setSlim] = useState(false);
useEffect(() => {
  const onScroll = () => setSlim(window.scrollY > 80);
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
}, []);

<div hidden={!slim} style={{ position: 'fixed', inset: '0 0 auto', zIndex: 'var(--gds-z-sticky)' }}>
  <CompactHeader
    tool="inventory"
    navLabel="Inventory steps"
    toolSwitcher={<ToolSwitcher tool="inventory" compact />}
    account={{ name: 'Elena Vidal', initials: 'EV' }}
  >
    {steps.map((step) => (
      <CompactHeader.Segment key={step.href} href={step.href} current={step.href === here}>
        {step.label}
      </CompactHeader.Segment>
    ))}
  </CompactHeader>
</div>;
```

Build the segments from the same list as the `Steps` row, so the two never differ. `position: sticky` works too when the bar is the first thing in the scrolling element.

## Props

| Prop           | Values                                                                                      | Default                 |
| -------------- | ------------------------------------------------------------------------------------------- | ----------------------- |
| `tool`         | a tool. Which symbol shows                                                                  | required                |
| `toolName`     | ReactNode. Figma `Tool name`                                                                | the name in `toolNames` |
| `homeHref`     | string. Makes the symbol and the name a link                                                |                         |
| `children`     | `CompactHeader.Segment` elements. Figma `Steps = 5, 6, 7, 8`: here any number               | required                |
| `navLabel`     | string. The name of the step navigation                                                     | `Steps`                 |
| `toolSwitcher` | ReactNode: `<ToolSwitcher compact>`, the round button with the grid icon                    |                         |
| `account`      | `{ name, initials, href? }`, or your own element. Figma `Initials`. `name` names the avatar |                         |

Other props go to the `header`.

`CompactHeader.Segment`:

| Prop       | Values                                                                 | Default  |
| ---------- | ---------------------------------------------------------------------- | -------- |
| `children` | ReactNode. Figma `Label`                                               | required |
| `current`  | boolean. Figma `State = Current`                                       | `false`  |
| `href`     | string                                                                 |          |
| `render`   | an element or a function. Renders the segment as it, for a router link |          |

Other props go to the `a`.

## Tokens

The bar: `color.surface.tool.base`, `color.content.on-tool.primary`, `size.bar.top`, `space.page.edge`, `space.gap.md` between the three parts, `space.gap.sm` in the brand, `space.gap.control` between the switcher and the avatar. `type.wordmark` for the tool name.

A segment: `size.control.compact`, `space.inset.control`, `radius.control`, `space.gap.hairline` between segments, `type.body-s-strong`. Current: `color.surface.default.subtle` and `color.content.default.primary`.

The avatar: `size.avatar`, `radius.pill`, `color.surface.default.subtle`, `color.content.default.primary`, `type.body-s`.

Not in Figma: `compact-header.focus-ring` (gds-only alias of `color.content.on-tool.primary`), `compact-header.segment.bg-hover` (gds-only alias of `color.surface.on-tool.selected`).

## Do and don't

- Show it instead of the top bar and the steps once the page has scrolled past about 80 px. Fix it to the top; the page scrolls beneath it.
- Keep the same tool, the same number of steps, the same order and the same current step as the `Steps` row it replaces.
- Use short labels: a segment has one line and no status line. A label that does not fit ends with an ellipsis.
- Do not use it as the only step navigation. It stands in for `Steps`; it does not replace it at the top of the page.
- Do not show it together with the top bar. Hide it (`hidden`) until the page has scrolled.

## Accessibility

- The steps are pages, so the row is navigation, as in `Steps`: a `nav` with an ordered list of links. The current one carries `aria-current="step"`. Each segment is reached with Tab and followed with Enter.
- Give `navLabel` the name the `Steps` row has, in the language of the page. While the bar shows, the page has the step navigation twice; the same name tells a screen reader user they are the same.
- Keep the bar `hidden` until it shows, so it is not announced or focusable while the top bar is on screen.
- The avatar is an image named by `account.name`, because the name is not written in this bar.
- The tool switcher keeps its accessible name ("Switch tool: Report") when the bar draws it as an icon.
- The focus ring takes the text colour of the tool ground, because the default ring colour can equal the ground.

## Differences from Figma

- Any number of segments, not only 5 to 8. Figma `Steps` is not a prop: the number of children decides.
- Hover is not drawn in Figma. A segment takes `color.surface.on-tool.selected` under the pointer.
- The tool switcher is a slot. Figma draws a round 40 button with the grid icon that is not a variant of `Tool switcher`. Pass `<ToolSwitcher compact>`: same fill and outline, the label and the chevron not shown.

## Not in Figma

- `homeHref` and `account.href`.
- Narrow screens. Figma draws the bar at 1408 only. Under 64rem the tool's name leaves the screen and stays for assistive technology. Under 48rem a segment keeps its whole label, the row of segments scrolls sideways without a scrollbar, and the bar brings the current segment to the middle of the row.
- Hover on the links of the bar. The tool's name gains an underline and the avatar a ring in `compact-header.segment.bg-hover`. Figma draws no hover for them.
