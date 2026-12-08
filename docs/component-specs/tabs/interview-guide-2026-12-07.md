# Interview Guide: Tabs

- Status: complete
- Started: 2026-12-07
- Base UI version documented from: `@base-ui/react` 1.8.0 (`@base-ui/react/tabs`)
- Previous guide: `interview-guide-2026-09-23.md` (dry run)

## Defect found before the interview

The API doc, docs page, and old spec name a prop `activationMode`. Base UI has no such prop. The real prop is `activateOnFocus` on `List`, a boolean, default `false`.

## 1. Shape

- [x] Q1: One `Tabs` component with one child per tab, or the five Base UI parts?
  > User first sketched flat `Tabs` and `Tab`, with content boxes outside that the builder connects ("Im not a fan of child named components"). Claude argued for one `Tab` per tab that holds label and content. User: "I trust you then. But make label a string + react.node prop."
  > Result: flat exports `Tabs` and `Tab`. `Tab` takes `label` (`ReactNode`, which includes `string`) and `children` (the content).

## 2. Props

- [x] Q2: Claude proposed the full prop set and the fixed behaviors. Change or add a prop?
  > "Looks good."

Exposed: `Tabs` `value`, `defaultValue`, `onValueChange`, `orientation`. `Tab` `value`, `label`, `children`, `disabled`.

Fixed, no prop: underline indicator, content stays mounted, manual activation (`Enter` or `Space`), looped focus, scroll for a wide tab row, one visual style.

Omitted: `className`, `style`, `render`.

## 3. Token mapping

Claude's call (not asked). See `spec.md`.
