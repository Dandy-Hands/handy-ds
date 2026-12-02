# Field re-interview guide (2026-11-30)

Scope: Field first, then Fieldset and Form. Base UI 1.8.0 (`@base-ui/react/field`, `fieldset`, `form`).

Current shape: a set of parts (`Field.Root`, `Label`, `Control`, `Description`, `Error`, `Item`). Since 2026-10-28, overlays are one component with content props (`docs/api-conventions.md` section 1).

## 1. Shape

- Question: parts (current) or one component, `<Field label description error>` with the control as `children`?
- Decision:

## 2. Base UI members

| Base UI member | Decision |
| --- | --- |
| `Field.Root` `name` | |
| `Field.Root` `disabled` | |
| `Field.Root` `invalid` | |
| `Field.Root` `validate` | |
| `Field.Root` `validationMode` | |
| `Field.Root` `validationDebounceTime` | |
| `Field.Root` `dirty`, `touched`, `actionsRef` | |
| `Field.Label` `nativeLabel` | |
| `Field.Control` | |
| `Field.Description` | |
| `Field.Error` `match` | |
| `Field.Validity` | |
| `Field.Item` | |

## 3. Extension props

| Prop | Type | Default | Decision |
| --- | --- | --- | --- |

## 4. Token mapping

| Part | Tokens | Decision |
| --- | --- | --- |
| Label | `color/content/default/fg`, `typography/label/*` | |
| Description | `color/content/muted/fg`, `typography/caption/*` | |
| Error | `color/feedback/danger/fg`, `typography/caption/*` | |
| Gaps | `measure/space/*` | |

## Decisions (2026-11-30)

1. Shape: one component (user: "One component"). The control is `children`.
2. Error: `error` is one message for any failure; `validate` gives a message for each cause (user: "error prop + validate").
3. Members: user said the first list "seems like a lot". Cut to `invalid` and `validate`. `name`, `disabled` stay on the input; `validationMode` moves to Form; the rest are omitted. User accepted: `label`, `description`, `error`, `invalid`, `validate`, `children`.
4. Checkbox, Switch, Radio take their label as `children` (user: "children of the control").
5. Token mapping: Claude's call, recorded in `spec.md`.
