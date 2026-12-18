# MissingValue

What goes where a value would be when there is none. "— not estimated", never a blank cell or a zero (principle 10: absence of data is data). No Base UI primitive; it is plain markup.

## Anatomy

```
span.gds-missing-value[data-reason]
  .gds-missing-value__dash   (aria-hidden)
  .gds-missing-value__label
```

## Reasons

| `reason`             | Word               | GPC notation key (title) |
| -------------------- | ------------------ | ------------------------ |
| `not-estimated`      | not estimated      | NE                       |
| `not-occurring`      | not occurring      | NO                       |
| `included-elsewhere` | included elsewhere | IE                       |
| `confidential`       | confidential       | C                        |
| `pending`            | pending            |                          |
| `not-applicable`     | not applicable     |                          |
| `no-evidence`        | no evidence found  |                          |

The default is `not-estimated`.

## Usage

```tsx
<Table.Cell numeric>{value ?? <MissingValue reason="not-estimated" />}</Table.Cell>

<FieldRow title="Year the action starts" state="read-only">
  <MissingValue reason="not-applicable" />
</FieldRow>

<MissingValue reason="pending">{t('pending')}</MissingValue>   // translated word
```

## Props

| Prop       | Values                                              | Default         |
| ---------- | --------------------------------------------------- | --------------- |
| `reason`   | one of the seven reasons above                      | `not-estimated` |
| `children` | node. Replaces the English word, for translation    |                 |
| `title`    | string. Replaces the generated "not estimated (NE)" |                 |

Every other attribute of a `span` passes through.

## Tokens

It has no aliases of its own. It reads roles:

- The word: `type.body-s`, set in italic, in `color.content.default.secondary`.
- The dash: `color.content.default.secondary`. It has no text style of its own, so it takes the size of the value it stands in for.
- `space.gap.xs` between the dash and the word.

## Do and don't

- Use the reason that is true. "Not occurring" and "not estimated" mean different things in a GPC report.
- Use `no-evidence` when an AI draft searched the sources and found nothing for this value. It says nothing about whether the value exists elsewhere; the person fills it in or leaves it.
- Pass a translated word as `children`. The defaults are English.
- Don't add colour or an icon. If the person has to act, put an attention `Tag` next to it, as `FieldRow` does in its `missing-value` state, or an `Alert`.
- Put it on the default layer. It has no inverse look.

## Accessibility

The dash is hidden from screen readers, so they read only the word. The GPC code sits in the `title` (hover) for experts; the visible word never depends on it. The word is secondary text and holds 4.5:1 on the default layer.

## Not in Figma

The 1508 Figma file has no component for a missing value, so this one is gds-only. Figma shows the case once, in `Field row` ([1558:1621](https://www.figma.com/design/9GqW7XCrmBZMiABaC4AHJd/?node-id=1558-1621)), State = Missing value, where an attention `Tag` flags the row. `MissingValue` is what goes in the value slot of that row and in a `Table` cell.

It is the sibling of the supporting text of `Table` and `FieldRow`, and it is built from plain text: `type.body-s` in `color.content.default.secondary`, the style and colour those components use for notes and meta lines. It does not take the dashed outline of `Tag`. In a Tag, dashed means provisional: a draft that someone will finish. A missing value is not a draft, it is a fact about the data, and a row of outlined chips in a table would be louder than the figures next to them.

## Changes in 1.0

- The dash and the word are the same colour. 0.1 had a third, lighter text step for the dash, and 1.0 has two.
- Nothing else changed in looks: `type.text.sm` is now `type.body-s`, the same size in the new typeface.
