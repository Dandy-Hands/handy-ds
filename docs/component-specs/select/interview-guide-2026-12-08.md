# Interview Guide: Select (re-interview)

- Status: complete
- Started: 2026-12-08
- Base UI version documented from: `@base-ui/react` 1.8.0
- Replaces: `interview-guide-2026-09-23.md` (retroactive, no owner answers)

## 1. Shape
- [x] Q1: One component with an option list, or a set of parts?
  > "One component + children": `<Select><Option value="apple">Apple</Option></Select>`. Label comes from Field.

## 2. Base UI props
- [x] Q2: Multiple picks?
  > "One pick only". `multiple` is omitted. Combobox covers multiple picks.
- [x] Q3: Where does the menu open?
  > "Always below". `alignItemWithTrigger={false}`, not a prop.
- [x] Q4: Option groups with headings?
  > "Yes, with headings". Add `OptionGroup` with a `label` prop.
- [x] Q5: Prop list?
  > "Approve". `Select`: `value`, `defaultValue`, `onValueChange`, `placeholder`, `name`, `required`, `disabled`, `children`. `Option`: `value`, `disabled`, `children`. `OptionGroup`: `label`, `children`.

## 3. Extension props
Extension props: `placeholder` on `Select` (Base UI has it on `Select.Value`), `label` on `OptionGroup`, and the `Option` and `OptionGroup` components. Content props follow the Tabs and Field precedent (one component with content props).

## 4. Token mapping
Claude's call (token interview scope). See `spec.md`.
