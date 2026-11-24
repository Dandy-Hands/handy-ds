# Internal Spec: Select

> **Update 2026-11-23 (dimension grid plan).** The control `size` prop and `data-size` are removed. The control reads `hds/sem/measure/control/{step}`. `data-density` (`compact`, `default`, `comfortable`) on the control or an area moves its height and padding one step. Density does not change type. Where this spec names `size`, `data-size`, or `measure/size` for this control, read density and `measure/control`. Rules: `docs/api-conventions.md` section 5.3. Line heights read `typography/{role}/leading/{size}`.

- Status: docs-built
- Date: 2026-09-23
- Interview: `interview-guide-2026-09-23.md` (retroactive — answers derived from code)
- Base UI version documented from: `@base-ui/react` 1.8.0
- Code status: component exists (`src/components/Select.tsx` + `Select.css`)

## Description

Select picks one value from a known list that is too long for radio buttons and does not need typed filtering. The trigger is a standard input-height control showing the current value; opening it presents an elevated popup list of options. Select owns no props of its own — it is Base UI's Select with every visual part pre-wired to the design system's category looks.

## Usage

- Do use Select when the option list is fixed, longer than about five, and does not need filtering.
- Don't use it when the user must type to narrow the list — use Combobox; don't use it for short lists — use Radio; don't use it when any text is valid — use Autocomplete.
- Don't add a separate label component — `Select.Label` carries the field-label look.

## Base UI API

Wraps `@base-ui/react/select` 1.8.0 as a compound component that spreads every Base UI part unchanged and restyles the DOM-rendering parts via `part()` (`part.ts`), so all Base UI props (`items`, `value`/`defaultValue`, `onValueChange`, `multiple`, `name`, `disabled`, `required`, `render`, ...) keep their documented semantics and types such as `Select.Root.Props` stay importable from `@base-ui/react/select`.

Styled parts:

| Part | Look |
| --- | --- |
| `Trigger` | Field control (`hds-control hds-select__trigger`), `data-size="md"` default; own CSS adds `justify-content: space-between` + pointer cursor |
| `Icon` | Chevron-down glyph by default (`hds-select__icon`) |
| `Positioner` / `Popup` / `List` | Shared popup positioner; Popup is `hds-surface hds-popup hds-list` at `data-elevation="2"` |
| `Item` | Action list item (`hds-action hds-item`) pinned `data-priority="tertiary"` |
| `ItemIndicator` | Built-in check glyph (`hds-item__indicator`) |
| `Label` / `GroupLabel` | Field-label / list-label looks (`hds-field__label`, `hds-list__label`) |
| `Separator` | Shared divider look (`hds-separator`) |
| `Backdrop` | Shared overlay scrim (`hds-backdrop`) |

Passthrough-only parts (`Root`, `Value`, `ItemText`, `Group`, `Portal`, `ScrollUpArrow`, `ScrollDownArrow`) render no styled DOM; every prop passes through the spread, `ref` included.

## Extension API

None. Select adds no props. Visual overrides happen by passing props to parts — e.g. `data-size="lg"` on `Trigger` — because `part()` applies defaults the caller can override.

## Token mapping

> **Provisional (2026-10-07).** The token rework renamed every token. The names below are the provisional mapping from the previous spec (token spec section 9, item 5). This component's re-interview confirms them.

Borrows per part, per the previous token spec, section 9, now withdrawn ("Select: Trigger: Input. Popup: Surface. Options: Action"):

| Part | Tokens |
| --- | --- |
| Trigger | `hds/sem/color/field/{default,hover,error,disabled}/{bg,fg,border,placeholder}`, `hds/sem/measure/space/*`, `hds/sem/measure/size/*`, `hds/sem/radius/control`, `hds/sem/border/control` |
| Popup (Surface elevation 2) | `hds/sem/color/surface/floating/*`, `hds/sem/elevation/floating`, `hds/sem/measure/space/600`, `hds/sem/radius/container`, `hds/sem/border/container` |
| Items (Action tertiary) | `hds/sem/color/action/tertiary/{default,hover,active,selected,disabled}/{bg,fg,border}` — `hover` covers `[data-highlighted]`, `selected` covers `[data-selected]`; item measure reads `hds/sem/measure/space/*`, `hds/sem/radius/control`, `hds/sem/border/control` |
| Group label / list label | `hds/sem/color/content/default/fg`, `hds/sem/typography/label/*` |
| Separator | `hds/sem/color/graphic/divider/default`, `hds/sem/border/divider` |
| Backdrop | `hds/sem/color/overlay/scrim` |
| Focus ring | `hds/sem/color/focus/ring`, `hds/sem/border/focus` (from `base.css`) |

Notes:

- Trigger states come from Base UI's own data attributes (`data-popup-open` styles like focus, `data-invalid`/`aria-invalid` like error, `data-disabled` like disabled) — no component-specific state classes.
- Items pin Action size `md` (only Button opens the Action size axis — `.claude/decisions.md` "Button size axis").
- Code and spec agree; no conflicts to flag.
