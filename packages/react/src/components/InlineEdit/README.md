# InlineEdit

A value shown as text that turns into a field when edited, and confirms the save. For values on a profile or in a summary that are read far more often than they are changed.

Figma: `Input · Inline edit` ([1413:1166](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1413-1166)). The saved state shows Figma `Confirmation badge` ([1413:1084](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1413-1084)).

```tsx
<InlineEdit
  label="Area"
  value={area}
  onSave={saveArea}
  placeholder="Add value"
  tag={<Tag>Edited by you</Tag>}
  saved={justSaved ? 'Saved' : undefined}
  description="Updated by you, 17 May 2027 · was 185 km²"
/>
```

## Anatomy

```
.gds-inline-edit[role=group][data-on][data-width][data-editing][data-empty][data-readonly][data-disabled]
  .gds-inline-edit__label-row[data-hidden]
    .gds-inline-edit__label
    (tag)?                          the caller's Tag
    .gds-confirmation-badge?        when `saved` is given
  at rest:
  .gds-inline-edit__display         a button; a span when read-only
    .gds-inline-edit__content
      .gds-inline-edit__value       the value, or the placeholder
      .gds-inline-edit__edit-icon?  while empty
      .gds-inline-edit__suffix?
  editing:
  .gds-inline-edit__editor
    .gds-inline-edit__field
      .gds-inline-edit__input
      .gds-inline-edit__suffix?
    .gds-inline-edit__save
    .gds-inline-edit__cancel
  .gds-inline-edit__help?
```

## Props

| Prop                                           | Values                                                            | Default          |
| ---------------------------------------------- | ----------------------------------------------------------------- | ---------------- |
| `label`                                        | node. Required. The name of the value (Figma "Label")             |                  |
| `hideLabel`                                    | boolean. Takes the label row off the screen (Figma "Show label")  | `false`          |
| `tag`                                          | node. A `Tag` next to the label (Figma "Show tag")                |                  |
| `value`, `defaultValue`                        | string. The saved value (Figma "Value"). `''` is Figma "Empty"    | `''`             |
| `onSave`                                       | `(value: string) => void`. The Save button or Enter               |                  |
| `onCancel`                                     | `() => void`. The Cancel button or Escape                         |                  |
| `editing`, `defaultEditing`, `onEditingChange` | the open field, controlled or not (Figma "State = Editing")       | `false`          |
| `placeholder`                                  | node. Shown while there is no value (Figma "Placeholder")         |                  |
| `suffix`                                       | node. Text after the value (Figma "Suffix")                       |                  |
| `description`                                  | node. The helper line (Figma "Helper")                            |                  |
| `saved`                                        | node. The label of the confirmation badge (Figma "State = Saved") |                  |
| `width`                                        | `fill` `hug` (Figma "Width")                                      | `fill`           |
| `readOnly`                                     | boolean (Figma "State = Read-only")                               | `false`          |
| `disabled`                                     | boolean. Not in Figma                                             | `false`          |
| `on`                                           | `default` `inverse`. Not in Figma                                 | `default`        |
| `saveLabel`, `cancelLabel`                     | node. The text of the two buttons                                 | `Save`, `Cancel` |
| `editLabel`                                    | string. Read before the label on the value: "Edit Area 187 km²"   | `Edit`           |

How the Figma properties map:

- **State.** Hover is `:hover`. Editing is the component's own state, open to the application through `editing`. Empty is a value of `''`: `data-empty`. Saved and Read-only are decided by the application: `saved` and `readOnly`.
- **Show suffix, Show helper, Show tag.** Not props. The part shows when `suffix`, `description` or `tag` is given.
- **Show label.** `hideLabel`. The tag sits in the label row, so it is not shown either. The badge still shows.
- **Saved.** The component cannot know that a save worked. The application passes `saved` when it did, swaps the tag to "Edited by you" and passes the helper line. It takes `saved` away when the confirmation has been seen.

`onSave` is called every time the user saves, also when the text did not change. With `value` the application owns the value; with `defaultValue` the component keeps what was saved.

## Tokens

`inline-edit.*` (gds-only aliases: the Figma component binds semantic roles).

| Part          | Token                                                                                            | Points at                                                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Label, helper | `inline-edit.label-fg`, `.help-fg`, `.label-type`                                                | `color.content.default.secondary`, `type.body-s`                                                                                      |
| Value         | `inline-edit.value-fg`, `.value-type`                                                            | `color.content.default.primary`, `type.subtitle`                                                                                      |
| Placeholder   | `inline-edit.placeholder-fg`                                                                     | `color.content.default.secondary`                                                                                                     |
| Suffix        | `inline-edit.suffix-fg`, `.suffix-type`                                                          | `color.content.default.secondary`, `type.body-s`                                                                                      |
| Underline     | `inline-edit.underline`, `.underline-hover` (hover and empty)                                    | `color.line.divider.default`, `color.line.border.strong`                                                                              |
| Field         | `inline-edit.field.bg`, `.fg`, `.border`, `.border-focus`, `.radius`, `.padding-x`, `.padding-y` | `color.interactive.field.*`, `radius.control`, `space.inset.control`, `space.inset.sm`                                                |
| Disabled      | `inline-edit.fg-disabled`                                                                        | `color.interactive.disabled.fg`                                                                                                       |
| Inverse layer | `inline-edit.inverse.*`                                                                          | `color.content.on-inverse.*`, `color.line.divider.on-inverse`, `color.line.border.on-inverse`, `color.interactive.field-on-inverse.*` |

Save and Cancel are `Button` at size `sm`, `primary` and `secondary`, on the layer of the field. Their tokens are the button's.

Read straight from the roles: `space.gap.md` (label to value to helper), `space.gap.sm` (label to tag, field to buttons), `space.gap.control` (value to suffix), `space.gap.xs` (value to underline), `border.width.default`, `border.width.focus`. The badge takes `color.surface.tool.accent` from the tool it sits in.

## Do and don't

From the Figma description: an inline-editable value, city profile style. The tag sits next to the label. Hover makes the underline stronger. Editing turns the whole value into a focused field with Save and Cancel. Saved goes back to the value with a confirmation badge, the tag "Edited by you" and the helper line. Read-only has no underline. Empty shows the placeholder with an edit icon and a stronger underline, so it reads as a field.

- Use it for one value that is mostly read. For several values edited together, use a form with `TextField`.
- Use `readOnly` for a value the user may see and not change. Do not show an underline on something that cannot be edited.
- Say where the value comes from with the tag: `dashed` "Prefilled" before the user touched it, `outline` "Edited by you" after.
- After a save, say what changed in the helper: who, when, and the value before.
- Show the badge only after the save worked. Take it away once it has been seen.
- The placeholder says what to do: "Add value".
- The suffix is a note about the value, such as a unit or the year of an estimate. It is not edited.

## Accessibility

- The whole component is a `group` named by the label.
- At rest the value is a button. Its name is the hint, the label and the value: "Edit Area 187 km²". The helper describes it.
- **How focus moves.** Enter, Space or a click on the value opens the field: focus goes into the input and its text is selected. Enter in the input saves. Escape, anywhere in the open field, cancels. After a save or a cancel, focus goes back to the value. Tab goes from the input to Save, then to Cancel.
- Focus never moves by itself: a field that first shows open (`defaultEditing`) does not take focus.
- Escape closes this field only. It does not close a dialog or a drawer the field sits in.
- Leaving the open field without saving keeps it open with what was typed. Nothing is saved or thrown away without the user saying so.
- The input is named by the label and described by the helper.
- The confirmation badge has `role="status"`: it is read when it appears.
- Pass `saveLabel`, `cancelLabel` and `editLabel` in the language of the page.

## Differences from Figma

- **Focus in the open field.** Figma draws the field with the 2 px focus border in the one Editing variant. Code draws that border while focus is in the input. When focus is on Save or Cancel the field has its 1 px resting border and the button has the focus ring, so there is one focus mark at a time.
- **Border.** Figma draws the border inside the box. Code uses a 1 px border, takes it off the padding and draws the focus inward as an outline, so the text does not move. This is what `TextField` does.
- **Suffix while editing.** In Figma the suffix follows the text. In code the input fills the field and the suffix sits at its end, as in `TextField`.
- **Save and Cancel.** Figma places Button instances. The component draws the two buttons itself from the button's tokens, because a component does not import a sibling for a part it can build.

## Not in Figma

- **Disabled.** Built from `color.interactive.disabled.fg` for the label, the value, the suffix and the helper, with the resting underline.
- **Inverse layer.** Built from the `on-inverse` content and line roles, `color.interactive.field-on-inverse.*` and the inverse button tokens.
- **Keyboard focus at rest.** The standard focus ring on the value.
