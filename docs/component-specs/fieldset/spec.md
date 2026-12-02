# Internal Spec: Fieldset

Status:
- spec: reviewed
- code: built
- figma: pending
- docs: built

- Date: 2026-12-02
- Interview: `interview-guide-2026-12-02.md`
- Base UI version: `@base-ui/react` 1.8.0 (`@base-ui/react/fieldset`)
- Code: `src/components/Field.tsx`, `Field.css` (Fieldset stays in the Field files)

## Description

Fieldset is a heading (the legend) over a group of Fields that belong together, such as an address. It is one component, the same shape as Field. A screen reader reads the legend before each input in the group. `disabled` disables every input in the group.

## Usage

- Do use a Fieldset when two or more Fields answer one question or describe one thing, such as an address.
- Do give every Fieldset a `legend`.
- Don't use a Fieldset for one Field. Use Field.
- Don't use a Fieldset only for space between Fields. Use Stack.

## Base UI API

| Base UI member | Decision |
| --- | --- |
| `Fieldset.Root` | Internal. Renders `<fieldset>`. |
| `Fieldset.Root` `disabled` | Expose. Disables every input in the group. |
| `Fieldset.Legend` | Internal. Filled from `legend`. |
| `render` | Omit. Fieldset always renders `<fieldset>`. |
| `className` | Passes to the `<fieldset>`. |

## Extension API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `legend` | `ReactNode` | — | The group heading. |
| `disabled` | `boolean` | `false` | Disables every input in the group. |
| `children` | `ReactNode` | — | The Fields in the group. |

`legend` breaks the "no shortcut props" rule on purpose, as Field does (`docs/api-conventions.md` section 1).

## Token mapping

| Part | Tokens |
| --- | --- |
| Legend | `color/content/strong/fg`, `typography/label/{family,weight,tracking}`, `typography/label/size/lg`, `typography/label/leading/lg` |
| Legend, disabled | `color/field/disabled/fg` |
| Gap, legend to first Field | `measure/space/200` |
| Gap between Fields | `measure/space/400` |

The legend uses `label` at `lg` and `content/strong`, so it reads above the Field labels (`label` at `md`, `content/default`). Density does not change the type or the gaps.

## Follow-ups

- Radio docs use `Fieldset.Root render={<Radio.Group />}`. Fieldset has no `render` now. The Radio Group interview decides how a radio group gets its legend.
