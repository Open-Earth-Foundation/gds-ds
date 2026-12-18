# Question

One question of a questionnaire: whether it is answered, whether it must be, the question, a hint and the answer. The answer is always shown. The component gives the question its place as the name of the group; the control that takes the answer is the caller's.

Figma: `Question` ([1591:2491](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1591-2491)).

| Figma                                | Code                                                               |
| ------------------------------------ | ------------------------------------------------------------------ |
| Question                             | `question`                                                         |
| Hint, Show hint                      | `hint`. It shows when given                                        |
| Answer = Choice, Text, Numbers, File | `answer="choice"`, `"text"`, `"numbers"`, `"file"`, and `children` |
| Status = Unanswered, Answered        | `status="unanswered"`, `"answered"`                                |
| Requirement = Required               | `requirement="required"` and `tag={<Tag variant="solid">…</Tag>}`  |
| Requirement = Optional               | `requirement="optional"` and `tag={<Tag variant="dashed">…</Tag>}` |
| Show status icon                     | `hideStatusIcon`                                                   |

## Anatomy

```
div.gds-question[role=group][data-answer][data-status][data-requirement]
  svg.gds-status-icon.gds-question__status-icon?   (StatusIcon: not-started or complete)
  .gds-question__body
    .gds-question__tag?        (describes the group)
    .gds-question__question    (names the group)
    .gds-question__hint?       (describes the group)
    .gds-question__answer      (children)
```

## Props

| Prop             | Values                                                            | Default                      |
| ---------------- | ----------------------------------------------------------------- | ---------------------------- |
| `question`       | ReactNode. Figma Question                                         | required                     |
| `hint`           | ReactNode. Figma Hint                                             |                              |
| `children`       | ReactNode. The control or controls that take the answer           | required                     |
| `answer`         | `choice` `text` `numbers` `file`. Sets how the answer is laid out | `choice`                     |
| `status`         | `unanswered` `answered`. Picks the status icon                    | `unanswered`                 |
| `requirement`    | `required` `optional`                                             | `required`                   |
| `tag`            | ReactNode. The `Tag` that says the requirement                    |                              |
| `statusLabel`    | string. The name of the status icon, for a translated word        | "Not answered" or "Answered" |
| `hideStatusIcon` | boolean. Figma Show status icon, turned off                       | `false`                      |
| `id`             | string. The question gets `<id>-question`, the hint `<id>-hint`   | generated                    |

Every other attribute of a `div` passes through.

What `answer` does:

- `choice` and `text`: one control, as wide as `question.answer-width` or as the space there is.
- `numbers`: the fields share the whole row in equal parts and stand on one line.
- `file`: the button, or the name of the attached file, keeps its own width.

The component cannot write "Required" or "Optional", because it holds no translated text. So the requirement has two parts: `requirement` marks the root (`data-requirement`), and `tag` is the tag the reader sees. Pass both.

```tsx
<Question
  id="q-boundary"
  question="Has the boundary changed since the last inventory?"
  hint="Your last inventory is Inventory 2025."
  tag={<Tag variant="solid">Required</Tag>}
  answer="text"
  status={value ? 'answered' : 'unanswered'}
>
  <TextField label="Has the boundary changed since the last inventory?" hideLabel />
</Question>
```

## Tokens

From the roles Figma binds: `space.gap.md` between the icon and the column, `space.inset.lg` above and below, `border.width.default` and `color.line.divider.default` for the line under the question, `space.gap.sm` between the parts of the column, `type.subtitle` and `color.content.default.primary` for the question, `type.body-s` and `color.content.default.secondary` for the hint, `space.gap.lg` between the fields of an answer and `space.inset.xs` above it.

gds-only (`tokens/components/question.tokens.json`): `question.answer-width`.

The status icon brings its own tokens (`status-icon.*`). The filled check is the accent of the tool the question sits in.

## Do and don't

- Use it for the questions of a list inside a section card. The answer is always open: a question does not collapse.
- Mark a question that must be answered with a solid tag and one that may be skipped with a dashed tag.
- Use a control with a fixed set of choices for a choice, a text field for text, two labelled fields with their unit for numbers, and a button that becomes the file name for a file.
- Set `status="answered"` once there is an answer. The dashed ring becomes a filled check.
- Do not add a line between questions. Each draws the divider under itself (`color.line.divider.default`).
- Do not use the status icon for right or wrong. It only says whether there is an answer.

## Accessibility

The root is a `div` with `role="group"`. The question is its name (`aria-labelledby`); the tag and the hint are its description (`aria-describedby`). A screen reader user who enters the answer hears the question, then "Required" and the hint, then the control.

Why a group with `aria-labelledby` and not `fieldset` and `legend`: the tag sits above the question and the status icon beside both, and a `legend` has to be the first child and does not take part in that layout. The group gives the same name and description to every kind of answer.

The group names what is inside it, but a control should still have a name of its own:

- A `TextField` takes the question as its `label`, with `hideLabel`.
- Any other single control points at the question: `aria-labelledby="<id>-question"`, with the `id` you gave the question.
- The fields of a `numbers` answer keep their own visible labels.
- A `RadioGroup` has a label of its own. Make it say what to do ("Choose one"), not the question again.

The status icon is an image named "Answered" or "Not answered". Pass `statusLabel` in the language of the page. The shape carries the status, not the colour. The component adds no tab stops.

`requirement="required"` does not set `required` on the control. Set it on the control too, where the control takes it.

## Differences from Figma

- **Answer width.** A single choice or text control is 500 wide in Figma with no variable, and no size role has that value. `question.answer-width` points at `size.modal.sm`, which is 520.
- **The answer is a slot.** Figma nests a Dropdown, an Input, two Inputs with a unit, or a Button. Here the caller puts the control in `children`, and `answer` only lays it out.
- **The tag is a slot.** Figma nests the Tag. Here the caller passes it in `tag`, because the word on it is translated text.
