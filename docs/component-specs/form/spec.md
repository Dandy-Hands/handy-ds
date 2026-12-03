# Internal Spec: Form

Status:
- spec: reviewed
- code: built
- figma: not needed (no visual parts; the Form gap shows in the Field and Fieldset pages)
- docs: built

- Date: 2026-12-02
- Interview: `interview-guide-2026-12-02.md`
- Base UI version: `@base-ui/react` 1.8.0 (`@base-ui/react/form`)
- Code: `src/components/Field.tsx`, `Field.css` (Form stays in the Field files)

## Description

Form holds Fields and Fieldsets, checks them, and gives their values to `onFormSubmit` as one object keyed by input `name`. It shows server errors on the matching Fields through `errors`. The submit control is a normal Button with `type="submit"`.

## Usage

- Do give every input a `name`. Values and server errors use it.
- Do submit with `<Button type="submit">`.
- Do put server errors in `errors`, keyed by input `name`.
- Don't use the native `onSubmit` or `action`. Use `onFormSubmit`.

## Base UI API

| Base UI member | Decision |
| --- | --- |
| `onFormSubmit` | Expose. Runs only when every Field is valid. Calls `preventDefault()`, so the page does not reload. |
| `errors` | Expose. Keys match the input `name` (Field reads the name from its input). |
| `validationMode` | Expose. Applies to every Field (Field has no `validationMode`). Default `onSubmit`: check on submit, then again on each change. |
| `actionsRef` | Omit. No use is known. |
| Native `onSubmit`, `action` | Omit from the docs. One method to submit. Limit: the types still accept them, because they are native form attributes. |
| `render` | Omit. Form always renders `<form>`. |
| `className` | Passes to the `<form>`. |

## Extension API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Fields, Fieldsets, and the submit Button. |

No extension props.

## Token mapping

| Part | Tokens |
| --- | --- |
| Gap between children | `measure/space/600` |

Form has no color, type, border, or surface. A Fieldset inside a Form keeps its own gaps (`space/200`, `space/400`). The Form gap is one step larger, so a Fieldset reads as one group among single Fields. Density does not change the gap.

## Follow-ups

- The Field spec follow-up about server errors is answered: `errors` matches the input `name`.
