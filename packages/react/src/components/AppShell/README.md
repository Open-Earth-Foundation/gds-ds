# AppShell

The page frame: the tool ground, the top region with the top bar and the steps, the content pane, and the footer. The shell owns the ground and the places. The application passes what goes in them.

## Anatomy

```
.gds-app-shell[data-gds-tool]             (you set the tool; the shell paints its ground)
  .gds-app-shell__top                     AppShell.Top
    header.gds-top-bar                    TopBar
    nav.gds-steps                         Steps (when the page is a step of a workflow)
  main.gds-app-shell__main[data-joins]    AppShell.Main: the content pane
    header.gds-page-header                PageHeader
    …                                     the page
  footer.gds-footer                       Footer
```

Kept from 0.1, not in Figma:

```
  nav.gds-app-shell__side-nav[aria-label=Main]                     AppShell.SideNav, beside the pane
    p.gds-app-shell__nav-group*
    a.gds-app-shell__nav-item[data-current][aria-current=page]*    (.nav-icon?, .nav-label, .nav-step?)
  .gds-app-shell__empty                                            AppShell.Empty, inside the pane
```

## Usage

```tsx
<AppShell.Root data-gds-tool="inventory">
  <AppShell.Top>
    <TopBar
      tool="inventory"
      context={<TopBar.Context city="Riverton" line1="Meridia" line2="3 inventories" />}
      toolSwitcher={<ToolSwitcher tool="inventory" />}
      account={{ name: 'Elena Vidal', initials: 'EV' }}
    />
    <Steps aria-label="Inventory steps">
      <Steps.Step href="/inventory" current>
        Your inventories
      </Steps.Step>
      <Steps.Step href="/inventory/energy">Stationary energy</Steps.Step>
    </Steps>
  </AppShell.Top>
  <AppShell.Main joins="start">
    <PageHeader context="Your report 2027" title="Riverton, Meridia" />…
  </AppShell.Main>
  <Footer links={links} copyright={copyright} />
</AppShell.Root>
```

Give the root the height of the page (`min-height: 100vh` on it or `height: 100%` on its parents). The pane then fills the page and the footer sits at the end.

## Parts

| Part                  | Element  | Props                                                                                                    |
| --------------------- | -------- | -------------------------------------------------------------------------------------------------------- |
| `AppShell.Root`       | `div`    | Any `div` prop. Set `data-gds-tool` here. `sheen`: boolean, the soft light of the final screens          |
| `AppShell.Top`        | `div`    | `children`: `TopBar`, then `Steps`                                                                       |
| `AppShell.Main`       | `main`   | `joins`: `start` `end`. The top corner the current step sits over, when it is the first or the last step |
| `AppShell.SideNav`    | `nav`    | Any `nav` prop. Named "Main"; pass `aria-label` for another name                                         |
| `AppShell.NavGroup`   | `p`      | `children`: the heading of a group of items                                                              |
| `AppShell.NavItem`    | `a`      | `icon`, `current`, `step`, any `a` prop                                                                  |
| `AppShell.Empty`      | `div`    | `title`, `children`: the pane with nothing in it yet                                                     |
| `AppShell.TopBar`     | `header` | Deprecated. Use the `TopBar` component in `AppShell.Top`. `brand`, `switcher`, `actions` still work      |
| `AppShell.Breadcrumb` | `nav`    | Deprecated. Use `context` of the `PageHeader` component. `items` still works                             |
| `AppShell.PageHeader` | `div`    | Deprecated. Use the `PageHeader` component. `title`, `subtitle`, `actions` still work                    |

## Tokens

The ground: `nav.bg` (`color.surface.tool.base`), `color.content.on-tool.primary`. The page: `space.inset.lg` above the top bar, `space.page.edge` at the sides, `size.layout.content-max` for the widest page. The steps sit `space.gap.control` plus `space.gap.lg` under the top bar.

The pane: `color.surface.default.subtle`, `radius.pane`, `elevation.pane`, `space.inset.pane` (top and sides), `space.inset.pane-bottom`, `space.section` between the parts of the page, `color.content.default.primary`.

The side navigation: `nav.sidebar-width`, `nav.item.fg`, `nav.item.bg-hover`, `nav.item.bg-current`, `nav.item.fg-current`, `nav.item.type`, `size.control.sm`, `radius.control`, `type.label` for a group heading.

The `nav.*` aliases were published in 0.1.2 and keep their names. Since 1.0 they point at the tool roles:

| Alias                 | 0.1.2                              | 1.0                              | Read by                             |
| --------------------- | ---------------------------------- | -------------------------------- | ----------------------------------- |
| `nav.bg`              | `color.surface.default.subtle`     | `color.surface.tool.base`        | the root                            |
| `nav.border`          | `color.line.border.subtle`         | `color.line.border.on-tool`      | no longer read                      |
| `nav.item.fg`         | `color.content.default.secondary`  | `color.content.on-tool.primary`  | nav item, group heading, focus ring |
| `nav.item.fg-hover`   | `color.content.default.primary`    | `color.content.on-tool.primary`  | no longer read                      |
| `nav.item.bg-hover`   | `color.surface.default.emphasized` | `color.surface.on-tool.selected` | nav item                            |
| `nav.item.bg-current` | `color.surface.default.emphasized` | `color.surface.default.subtle`   | nav item                            |
| `nav.item.fg-current` | `color.content.default.primary`    | `color.content.default.primary`  | nav item                            |
| `nav.item.type`       | `type.body-m-strong`               | `type.body-m-strong`             | nav item                            |
| `nav.sidebar-width`   | `size.layout.sidebar`              | `size.layout.sidebar`            | the root, with a side navigation    |
| `nav.topbar-height`   | `size.bar.top`                     | `size.bar.top`                   | the deprecated `AppShell.TopBar`    |

## Do and don't

- Set the tool on the root with `data-gds-tool`. The ground, the top bar, the steps and the footer follow it.
- Put `TopBar` first in `AppShell.Top`, and `Steps` under it when the page is a step of a workflow.
- Put the whole page in `AppShell.Main`, starting with `PageHeader`. The parts of the page sit `space.section` apart.
- Set `joins` when the current step is the first or the last of the row. Leave it out for a step in the middle and for a page with no steps.
- End every page with `Footer`, after the pane.
- Do not put a card around the pane or a second pane beside it. A page has one pane.
- Do not use the side navigation in a new page. 1508's pages have no sidebar: the steps are the navigation of a tool and the tool switcher moves between tools.

## Accessibility

- `AppShell.Main` is the `main` landmark. Use one per page.
- The shell adds no landmark of its own in the top region: `TopBar` is the `banner`, `Steps` a named `nav`, `Footer` the `contentinfo`.
- `AppShell.SideNav` is a `nav` named "Main". The current item carries `aria-current="page"`.
- On the tool ground a focus ring takes the text colour of the ground: in the side navigation, the breadcrumb and whatever else the shell holds outside the pane. The pane is light and takes the default ring again.
- The page header and its actions wrap in a narrow pane.
- The order in the DOM is the order on screen: top bar, steps, pane, footer.

## Not in Figma

`AppShell` is not a component in the 1508 file. It is built from how the pages of the file place `Top bar`, `Steps`, the content pane and `Footer` (page "↪ Final screens", for example "Inventory / Your inventories", [878:33449](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=878-33449)): a 1440 frame on the tool ground, 24 above the top bar, 16 at each side, the steps 36 under the top bar, the pane directly under the steps with 80 of padding (96 at the bottom) and a 32 radius, 56 between the parts of the page, and the footer directly under the pane.

What differs from those pages:

- The ground is flat `color.surface.tool.base`. `sheen` on `AppShell.Root` adds the soft light of the pages (the layer "Ground sheen"): light at the top start corner, dark at the bottom end corner. It is off by default because white text in the light corner is 3.0:1 to 3.5:1 on every tool but Report. Figma has no variable for it; the two ends are the gds-only `color.surface.ground-sheen.light` and `.dark`.
- 1508's pages have no sidebar. `AppShell.SideNav`, `NavGroup` and `NavItem` are kept from 0.1 and sit on the tool ground beside the pane.
- With no steps, the pane sits `space.inset.lg` under the top bar. The tool pages always have steps.
- Under 48rem the pane's padding is `space.inset.lg` and the side navigation is hidden. Figma draws 1440 only.
- `AppShell.Empty` is kept from 0.1.
