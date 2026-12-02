# Fieldset interview guide (2026-12-02)

Base UI 1.8.0 (`@base-ui/react/fieldset`): `Fieldset.Root` (renders `<fieldset>`, takes `disabled`), `Fieldset.Legend`.

## Decisions

1. Shape: one component, same as Field. The user asked what a fieldset is; Claude explained (a heading, the legend, over several Fields that belong together; a screen reader reads the legend before each input). The user accepted: "Sounds good to me".
2. Props: `legend`, `disabled`, `children`. No `gap` prop: Fieldset stacks its children with a fixed gap.
3. Token mapping: Claude's call, recorded in `spec.md`.
