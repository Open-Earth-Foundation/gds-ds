# TopBar

The bar at the top of every page: where you are, which tool you are in, the tool switcher and who is signed in. It sits on the tool ground.

Figma: `Top bar` ([1163:3773](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1163-3773)) and its part `Top bar / Context` ([1162:299](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1162-299)).

## Anatomy

```
header.gds-top-bar[data-type][data-access]
  .gds-top-bar__start
    .gds-top-bar__context                 (TopBar.Context, on a tool bar)
      p.gds-top-bar__city
      .gds-top-bar__meta
        p.gds-top-bar__line*
    svg.gds-logo                          (on the service bar; inside a.gds-top-bar__home with `homeHref`)
    a.gds-top-bar__back-link              (TopBar.BackLink, when you pass it in `start`)
  .gds-top-bar__centre                    (tool bar only)
    .gds-top-bar__lockup                  (an `a` with `homeHref`)
      svg.gds-tool-icon[data-tone=light]
      .gds-top-bar__words
        .gds-top-bar__name
        .gds-top-bar__tagline
  .gds-top-bar__end
    nav.gds-top-bar__nav[aria-label]      (when `links` is given)
      ul.gds-top-bar__list > li.gds-top-bar__item* > a.gds-top-bar__link
    (the tool switcher you pass)
    .gds-top-bar__account                 (an `a` with `account.href`)
      .gds-top-bar__account-name
      .gds-top-bar__avatar
    (the sign-in you pass, when there is no account)
```

## Usage

```tsx
// A tool, signed in.
<TopBar
  tool="report"
  homeHref="/report"
  context={<TopBar.Context city="Riverton" line1="2027 report" line2="Open until 30 May" />}
  toolSwitcher={<ToolSwitcher tool="report" />}
  account={{ name: 'Elena Vidal', initials: 'EV' }}
/>

// The service, public.
<TopBar
  type="digital-service"
  homeHref="/"
  links={[
    { label: 'Cities', href: '/cities' },
    { label: 'Contact', href: '/contact' },
  ]}
  signIn={<Button variant="secondary" on="inverse" render={<a href="/sign-in" />}>Sign in</Button>}
/>
```

## Props

| Prop           | Values                                                                                                        | Default                   |
| -------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `type`         | `tool` `digital-service`. Figma `Type`                                                                        | `tool`                    |
| `tool`         | a tool. Which symbol the lockup shows. Needed on a tool bar: without it the lockup is left out                |                           |
| `toolName`     | ReactNode. Figma `Tool name`                                                                                  | the name in `toolNames`   |
| `tagline`      | ReactNode. The line under the tool name. Pass it in the language of the page                                  | `part of Digital Service` |
| `homeHref`     | string. Makes the lockup (tool) or the logo (service) a link                                                  |                           |
| `context`      | ReactNode: `<TopBar.Context>`. Figma `Show context`. Tool bar only                                            |                           |
| `start`        | ReactNode. Your own start, in place of the context or the logo. Figma `Back link`: pass `<TopBar.BackLink>`   |                           |
| `toolSwitcher` | ReactNode: `<ToolSwitcher>`                                                                                   |                           |
| `links`        | `{ label, href }[]`. Figma `Link 1`, `Link 2`. Any number                                                     |                           |
| `navLabel`     | string. The name of the navigation that holds the links                                                       | `Service`                 |
| `account`      | `{ name, initials, href? }`, or your own element. Figma `Name`, `Initials`. Given: Figma `Access = Signed in` |                           |
| `signIn`       | ReactNode. The sign-in button of the public bar. Not shown when `account` is given. Figma `Access = Public`   |                           |

Other props go to the `header`.

Figma `Access` is not a prop. The bar is signed in when `account` is given and public otherwise; `data-access` says which.

`TopBar.Context`: `city` (required), `line1`, `line2` (Figma `Show line 2`), `status`. Other props go to the `div`. Figma `Style` has one value, `Lines`, so it is not a prop.

`TopBar.BackLink`: `children` (the label), `href`, `render` for a router link. Other props go to the `a`.

`TopBar.Avatar`: `children` (the initials), `label` (the person's name, when it is not written beside the avatar). Use it inside your own account control.

## Tokens

`color.content.on-tool.primary` for every text and symbol. `size.bar.top` (minimum height), `space.page.edge` (sides), `space.gap.nav` between the three parts, `space.gap.lg` between the things at the end, `space.gap.control` inside the context, the lockup and the account, `space.gap.sm` between the two lines of the lockup.

Type: `type.serif-xs` (city), `type.label` (lines beside the city), `type.wordmark` (tool name), `type.label-s` (tagline), `type.body-m-strong` (links, back link), `type.body-m` (account name), `type.body-s` (initials).

The avatar: `size.avatar`, `radius.pill`, `color.surface.default.subtle`, `color.content.default.primary`.

Not in Figma: `top-bar.focus-ring` (gds-only alias of `color.content.on-tool.primary`).

## Do and don't

Figma has no description for `Top bar` or `Top bar / Context`. These rules are ours, read from the variants and the pages that use them. They are not from Figma.

- Use one top bar per page, as the first thing on the tool ground (`color.surface.tool.base`). The bar paints no ground. `AppShell` gives it the ground.
- Use `type="tool"` inside a tool: the context at the start, the tool's lockup in the centre. Use `type="digital-service"` on the pages of the service itself (home, cities, sign-in): the logo at the start and no lockup.
- Give `account` when someone is signed in. On a public page give `links` and `signIn`. Figma draws the public state on the service bar only.
- The context says where you are, not what the page is: the city, then one or two short lines (the report year, the deadline, the number of inventories). The lines show in capitals. Keep the page title in `PageHeader`.
- Use `<Button variant="secondary" on="inverse">` for sign-in, as Figma does.
- Do not put the bar on a light ground or a dark panel. Its text is the text colour of the tool ground.
- Do not put step navigation in the bar. `Steps` goes under it; `CompactHeader` replaces both once the page has scrolled.

## Accessibility

- The bar is a `header`. As a direct child of `body` or of the page's root it is the `banner` landmark. Use one per page.
- The links sit in a `nav` named by `navLabel`. Pass the name in the language of the page.
- The city is a paragraph, not a heading. The page's `h1` is in `PageHeader`.
- The initials in the avatar are hidden from assistive technology when the name is written beside it. `TopBar.Avatar` with `label` is an image with that name.
- With `homeHref` the lockup is one link named by the tool name and the tagline; the logo is a link named "GCoM Digital Service".
- The focus ring takes the text colour of the tool ground, because the default ring colour can equal the ground. This holds for everything the bar holds, also a control passed as `start`, `toolSwitcher`, `account` or `signIn`.
- `tagline`, `navLabel` and every text you pass are in the language of the page. The component holds English defaults only.

## Differences from Figma

- The tagline is drawn at 72 % opacity with no variable. It uses `opacity.muted` (70 %).
- The three parts are equal thirds in Figma, each cut off at its edge. Here the end is never cut: the start gives way first (the city ends with an ellipsis).
- The links and the tool switcher can show together. Figma draws links only on the public bar and the switcher only on the signed-in bar.
- The lines beside the city show in capitals whatever the text. Figma types them in capitals; `type.label` has no transform.

## Not in Figma

- `TopBar.BackLink`. Figma has a text property `Back link` ("All cities") and no layer that shows it. The part is an arrow (`Icon` `arrow-left`) and a label in `type.body-m-strong`, in the text colour of the tool ground.
- `status` on `TopBar.Context`. Figma has a text property `Status` ("WORKING") and no layer that shows it. It is a third line in `type.label`.
- `homeHref`, `account.href`, and the underline of a link under the pointer.
- `TopBar.Avatar` as a part of its own, for an account control you build (a menu trigger). Figma draws no account menu.
- Narrow screens. Figma draws the bar at 1408 only. Under 64rem the name beside the avatar and the words of the lockup leave the screen and stay for assistive technology. Under 48rem the lines beside the city leave the screen in the same way, the tool switcher is the round button with its icon, so the city's name has the room, and links that do not fit move to a second line. The bar never makes the page scroll sideways, down to 320 wide.
