# Component conventions

Every component in `@open-earth-foundation/gds-react` follows the same shape, so a reader of the DOM, the stylesheet or the Figma file sees the same names.

Since 1.0 the components are the ones 1508 delivered in Figma (file `Digital Service Prototype`, page "↪ components"). A component is built from its Figma component: the same name, the same variants, the same tokens. What the service needs and Figma does not have is kept, built from the same tokens, and marked "not in Figma".

## Behavior from Base UI, looks from tokens

A component takes its behavior (keyboard, focus, ARIA, open/close, controlled and uncontrolled state) from a [Base UI](https://base-ui.com) primitive and never re-implements it. It takes every visual value from a token through `var(--gds-…)`. Nothing else goes in a module file: the lint rules fail the build on a colour, length or duration literal, on a tier 1 value, on a deprecated name and on a name that does not exist.

## Names

| Thing               | Convention                                                                                                      | Example                                                                                                                                                    |
| ------------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Component           | the Figma name in PascalCase                                                                                    | `Tag`, `IconButton` (Figma "Button icon"), `SelectableSectionCard`                                                                                         |
| Root                | `gds-<component>`                                                                                               | `gds-button`, `gds-text-field`                                                                                                                             |
| Part                | `gds-<component>__<part>`                                                                                       | `gds-button__icon`, `gds-card__footer`                                                                                                                     |
| Variant, size, kind | data attribute set by a prop                                                                                    | `data-variant="secondary"`, `data-size="sm"`, `data-kind="warning"`                                                                                        |
| Layer               | `on` prop, `data-on`                                                                                            | `on="inverse"` → `data-on="inverse"`                                                                                                                       |
| Boolean prop        | present/absent data attribute                                                                                   | `data-elevated`, `data-striped`, `data-selected`                                                                                                           |
| State               | Base UI's own attribute, never renamed                                                                          | `data-disabled`, `data-checked`, `data-active` (tabs), `data-open` (dialog, tooltip), `data-popup-open` (trigger), `data-invalid` / `data-focused` (field) |
| Focus               | global `:focus-visible` rule in `styles/base.css`; its colour follows the layer through `--focus-ring-on-layer` | a part that paints an inverse or tool ground sets it, a light surface inside one sets it back to `initial`                                                 |

In source, the module file uses `.root` and `.part`; the build maps them (`vite.config.ts`, `scopedName`). Parts written in camelCase become hyphenated (`headerCell` → `gds-table__header-cell`).

Container state lives on the wrapper: a field is invalid, not its input; a table row is selected, not its cells.

A component published in 0.1.2 keeps its name when Figma calls it something else (`TextField` is Figma "Input"); its README says so.

## From a Figma component to props

- A **variant property** is a prop with the same name in camelCase and its values in lower-case kebab: Figma `Style = Inverse secondary` is `variant="secondary"` with `on="inverse"`; `Size = L | M | S` is `size="lg" | "md" | "sm"`.
- Figma writes the layer three ways: `On`, `Layer`, `Surface`, with values Default and Inverse. In code it is always **`on="default" | "inverse"`** (`On` in `src/on.ts`), the default is `default`, and the attribute is `data-on`. A component does not read its ground from the page: the caller says where it sits.
- A **state variant** that is a real interaction state (Hover, Focus, Pressed, Disabled, Open, Selected) is not a prop. It is CSS on the native or Base UI state: `:hover`, `:focus-visible`, `:active`, `[data-disabled]`, `[data-popup-open]`, `[data-selected]`. A state the application decides (Selected, Current, Read-only, Empty) is a prop.
- A **text property** is `children` when there is one, a named prop otherwise (`title`, `meta`, `description`).
- A **boolean "Show x" property** is not a prop: the part shows when its content is given (`meta` given → the meta line shows).
- An **instance swap or slot** is a `ReactNode` prop (`icon`, `action`, `children`). A component does not import another component to fill a slot the caller can fill.
- The **Figma description** of the component is its usage rule: it goes into the README under "Do and don't", in the README's words where it names old tokens.

## Tokens a component may read

Component aliases first (`button.action.bg`), semantic roles when no alias exists (`color.content.default.secondary`, `space.gap.sm`, `size.icon.md`). Never a primitive.

- The aliases Figma has are in `tokens/components.tokens.json`. That file mirrors the Figma "Component" collection and is changed only when Figma changes.
- An alias Figma does not have goes in `tokens/components/<component>.tokens.json`, one file per component, each token marked `"$extensions": { "gds": { "figma": false } }`. It references a tier 2 role, never a tier 1 value.
- A value in the Figma component that is bound to a variable uses that variable's token. A value that is a bare number or colour in Figma uses the role that has exactly that value; when no role has it, the component uses the closest role and the README lists the difference under "Differences from Figma". A literal is never written and a tier 1 or tier 2 token is never added to make a component fit.
- Tool colours come from the tool roles (`color.surface.tool.*`, `color.content.on-tool.*`, `color.data.accent`). A component never names a tool: the ancestor with `data-gds-tool` decides.

Typography is set with the shorthand plus the two things the shorthand cannot carry:

```css
font: var(--gds-type-body-s-strong);
letter-spacing: var(--gds-type-body-s-strong-letter-spacing);
text-transform: var(--gds-type-body-s-strong-text-transform);
```

Text styles in Figma are named styles (`Body S strong`), and the token has the same name (`type.body-s-strong`).

## Files

```
Button/
  Button.tsx          component, props as data attributes, doc comment with the anatomy
  Button.module.css   styles, tokens only
  Button.test.tsx     roles, names, state attributes, keyboard
  Button.stories.tsx  every variant and state
  README.md           purpose, Figma link, anatomy, props, tokens, do and don't, accessibility
```

The README of a component names its Figma component with a link to the node (`https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=<id with a hyphen>`), or carries a "Not in Figma" section that says what it is built from instead.

## Deprecating a prop

A prop or value published before is not removed in the release that replaces it. It keeps working, maps to its replacement, and carries `@deprecated Use …` in its doc comment. It leaves two minor versions later, with the deprecated tokens.

## Story text and the Language switch

Components hold no translated text: the app passes it in. Storybook's toolbar has a **Language** switch (English, Deutsch, Español, Français, Português, CityCatalyst's languages) that sets `<html lang>` and `globals.locale`. A story with visible text reads it and passes text in that language, so one story checks how every language fits:

```tsx
type Locale = 'en' | 'de' | 'es' | 'fr' | 'pt';
const copy: Record<Locale, { label: string }> = {
  en: { label: 'Upload your documents' },
  de: { label: 'Laden Sie Ihre Dokumente hoch' },
  // es, fr, pt
};

export const Default: Story = {
  render: (args, { globals }) => (
    <FileUpload.Dropzone {...args} label={copy[(globals.locale ?? 'en') as Locale].label} />
  ),
};
```

Pass the locale to anything that formats (`formatFileSize(size, locale)`, `Intl`). German is usually the longest: check it before review.

## Done means

- [ ] Every Figma variant is reachable through props, and every interaction state through CSS
- [ ] Anatomy in the doc comment and the README match the DOM
- [ ] A story for every variant and state, one on the inverse layer where the component has one, and one across tools where it reads a tool role; story text follows the Language switch
- [ ] The Storybook render matches the Figma component at the same size
- [ ] Tests cover the role, the accessible name, the state attributes and keyboard use
- [ ] `pnpm verify` green
