# Internal Spec: Field

Status:
- spec: reviewed
- code: built
- figma: pending
- docs: built

- Date: 2026-11-30 (re-interview; replaces the 2026-09-23 parts spec)
- Interview: `interview-guide-2026-11-30.md`
- Base UI version: `@base-ui/react` 1.8.0 (`@base-ui/react/field`)
- Code: `src/components/Field.tsx`, `Field.css`

Fieldset and Form are not part of this spec. Each gets its own interview. Until then, they stay in `Field.tsx` as they are.

## Description

Field is one form value with its label, description, and error. It is one component, not a set of parts (decided 2026-11-30, same rule as the overlays in `docs/api-conventions.md` section 1). Its `children` is one input, such as TextInput, Select, Slider, or a Checkbox. Field connects the label, the description, and the error to the input for screen readers.

## Usage

- Do wrap each labelled input in a Field.
- Do put `name`, `required`, `disabled`, and the value on the input, not on Field.
- Do use `error` for one message for any failure. Use `validate` for a different message for each cause.
- Don't use `label` for a Checkbox, Switch, or Radio. Those controls take their label as `children`. Field still adds `description` and `error` to them.
- Don't put two inputs in one Field. Use a Fieldset for a group.

## Base UI API

Field builds `Field.Root`, `Field.Label`, `Field.Description`, and `Field.Error` inside. The child input is the control: every handy-ds input reads the Field context.

| Base UI member | Decision |
| --- | --- |
| `Field.Root` `invalid` | Expose. Sets the error state from outside, for example from a server result. |
| `Field.Root` `validate` | Expose. Returns a message (or messages) for each cause, or `null`. Can be async. |
| `Field.Root` `name` | Omit. `name` stays on the input. |
| `Field.Root` `disabled` | Omit. `disabled` stays on the input. The label dims through CSS (`:has(:disabled)`). |
| `Field.Root` `validationMode` | Omit. Form sets it for all its fields (Form interview). |
| `Field.Root` `validationDebounceTime` | Omit. No use is known. Add it when an `onChange` check needs a wait time. |
| `Field.Root` `dirty`, `touched`, `actionsRef` | Omit. No use is known. |
| `Field.Label`, `Field.Description`, `Field.Error` | Internal. Filled from `label`, `description`, `error`. |
| `Field.Error` `match` | Internal. Not set: the error shows when the field is not valid, for any cause. |
| `Field.Label` `nativeLabel` | Internal. |
| `Field.Control` | Removed. The handy-ds inputs replace it. |
| `Field.Item` | Removed. The Checkbox Group and Radio Group interviews decide it. |
| `Field.Validity` | Removed. It is a second way to show errors. |
| `render`, `className` | `className` passes to the root. No `render`: Field always renders a `div`. |

## Extension API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Text above the input. Omit it for a Checkbox, Switch, or Radio. |
| `description` | `ReactNode` | — | Help text below the input. |
| `error` | `ReactNode` | — | The message when the field is not valid. Without it, Field shows the message from `validate`, or the browser message. |
| `invalid` | `boolean` | — | Marks the field not valid from outside. |
| `validate` | `(value, formValues) => string \| string[] \| null \| Promise<...>` | — | Checks the value. A returned string is the error message. |
| `children` | `ReactNode` | — | The one input. |

`label`, `description`, and `error` break the "no shortcut props" rule on purpose, as the overlays do (`docs/api-conventions.md` section 1). One component with props is a smaller surface than five parts.

Order: label, input, description, error. When the error shows, the description stays.

## Token mapping

| Part | Tokens |
| --- | --- |
| Label | `color/content/default/fg`, `typography/label/{family,weight,tracking}`, `typography/label/size/md`, `typography/label/leading/md` |
| Label, input disabled | `color/field/disabled/fg` |
| Description | `color/content/muted/fg`, `typography/caption/*` at `md` |
| Error | `color/feedback/danger/fg`, `typography/caption/*` at `md` |
| Input error state | The input reads `data-invalid` and uses `color/field/error/*` (`control.css`, no change). |
| Gap between parts | `measure/space/100` |

Notes:

- Density does not change the type or the gap. Density changes the input only.
- `color/feedback/danger/fg` on the page surfaces has no contrast check yet. The TODO list has this item.

## Follow-ups

- Checkbox, Switch, and Radio take their label as `children` (decided 2026-11-30). Their specs, code, docs, and Figma change.
- Every docs page and example that uses `Field.Root`, `Field.Label`, `Field.Control`, `Field.Description`, or `Field.Error` changes to the new Field.
- Form server errors: answered 2026-12-02 (Form interview). Field reads the name from its input, so Form `errors` matches the input `name`.
