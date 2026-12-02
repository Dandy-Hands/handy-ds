# Form interview guide (2026-12-02)

Base UI 1.8.0 (`@base-ui/react/form`): `Form` renders `<form>`. Members: `validationMode`, `errors`, `onFormSubmit`, `actionsRef`, plus the native form attributes.

Finding: a Field gets its name from the `name` on its input (`FieldRoot.js`: `effectiveName = name ?? registeredFieldName`). So `errors` reaches the right Field with no `name` on Field. This answers the open item from the Field interview.

## Decisions

1. Props: `onFormSubmit`, `errors`, `validationMode`, `children` (user: "Accept").
2. Omitted: native `onSubmit` and `action` (one method to submit), `actionsRef` (no use known).
3. Layout and tokens: Claude's call, recorded in `spec.md`.
