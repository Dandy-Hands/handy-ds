# Internal Spec: Select

Status:
- spec: reviewed
- code: built
- figma: built
- docs: pending

- Date: 2026-12-11
- Interview: `interview-guide-2026-12-08.md` (earlier retroactive guide: `interview-guide-2026-09-23.md`)
- Base UI version documented from: `@base-ui/react` 1.8.0 (`@base-ui/react/select`)
- Replaces the 2026-09-23 spec. The old compound API (`Select.Root`, `Select.Trigger`, ...) is removed. No backwards compatibility.

## Description

Select picks one value from a known list. The closed control is a field that shows the text of the picked option and a chevron. The open control is a menu of options under the field. Options can sit in groups with a heading.

## Usage

- Do use Select when the list is fixed, has more than about five options, and needs no filtering.
- Don't use it when the user must type to narrow the list. Use Combobox.
- Don't use it for a short list. Use Radio.
- Don't use it for more than one pick. Use Combobox.
- Do put each `Option` directly inside `Select` or inside an `OptionGroup`. A custom component that wraps `Option` does not work.
- Do put Select inside a Field to get a label, help text, and an error message.

## Base UI API

Exports are flat: `Select`, `Option`, and `OptionGroup`. No `Select.Root`, `Trigger`, `Value`, `Icon`, `Portal`, `Positioner`, `Popup`, `List`, `Item`, `ItemText`, `ItemIndicator`, `Group`, `GroupLabel`, `Separator`, `Backdrop`, `Label`, or scroll arrows are exported. `Select` draws them.

| Base UI member | Decision |
| --- | --- |
| `Root` `value`, `defaultValue`, `onValueChange` | Exposed on `Select`. Values are strings. |
| `Root` `name`, `required`, `disabled` | Exposed on `Select`. |
| `Root` `items` | Omitted from the API. `Select` builds it from its `Option` children so the closed field shows the option content. |
| `Root` `multiple` | Omitted (interview Q2). Combobox picks many. |
| `Root` `readOnly`, `modal`, `open`, `defaultOpen`, `onOpenChange`, `form`, `id`, `autoComplete`, `inputRef`, `isItemEqualToValue`, `itemToStringLabel`, `itemToStringValue`, `highlightItemOnHover`, `actionsRef`, `onOpenChangeComplete` | Omitted. Base UI defaults apply. |
| `Value` `placeholder` | Exposed as `placeholder` on `Select`. |
| `Positioner` `alignItemWithTrigger` | Omitted. Always `false`: the menu opens under the field (interview Q3). |
| `Positioner` `side`, `align`, offsets, collision props | Omitted. Defaults. The menu is as wide as the field (`--anchor-width`). |
| `Item` `value`, `disabled` | Exposed on `Option`. |
| `Item` `label`, `nativeButton` | Omitted. |
| `GroupLabel` | Exposed as `label` on `OptionGroup`. |
| `Label`, `Separator`, `Backdrop`, `Arrow`, `ScrollUpArrow`, `ScrollDownArrow`, `Portal` `container` | Omitted. Field gives the label. The menu has no arrow and no backdrop. |
| `className`, `style`, `render` | Omitted. Same recorded break of API conventions section 1 as Button, Toggle, and Tabs. |

## Extension API

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `Select` | `placeholder` | `ReactNode` | none | Text in the closed field when nothing is picked. |
| `Select` | `children` | `Option` and `OptionGroup` elements | required | The options. |
| `Option` | `children` | `ReactNode` | required | Option content: text, or an icon and text. The closed field shows the same content. |
| `OptionGroup` | `label` | `ReactNode` | required | Heading of the group. |
| `OptionGroup` | `children` | `Option` elements | required | The options of the group. |

`placeholder`, `label` on `OptionGroup`, and `children` as content break the "no shortcut props" rule of API conventions section 1 on purpose, like Tabs and Field: one component with content props.

Rules for the code:

- `Select` reads the props of its `Option` and `OptionGroup` children, as `Tabs` does. It passes `items` to Base UI so the closed field shows the content of the picked option. `false` and `null` children are skipped. `Option` and `OptionGroup` render nothing by themselves.
- Inside a Field, `Select` takes its label, description, error, and invalid state from Field (Base UI Field context).
- The menu is as wide as the field and opens below it, or above it when space is short.
- Rest props and `ref` go to the trigger.

## Token mapping

| Part | Property | Token |
| --- | --- | --- |
| Field (closed) | `background`, `color`, `border-color` | `hds/sem/color/field/{default,hover,focus,error,disabled}/{bg,fg,border}` (via `control.css`) |
| Field (closed) | placeholder color | `hds/sem/color/field/{default,disabled}/placeholder` |
| Field (closed) | height | `hds/sem/measure/control/1000` |
| Field (closed) | `padding-inline`, `gap` | `hds/sem/measure/space/300`, `hds/sem/measure/space/200` |
| Field (closed) | radius, border width | `hds/sem/radius/control`, `hds/sem/border/control` |
| Field (closed) | type | `hds/sem/typography/body/*` and `hds/sem/typography/label/leading/md` |
| Chevron | size | `hds/sem/measure/size/400` |
| Chevron | turn when open | `hds/sem/motion/control/{duration,easing}` |
| Menu | `background`, `border-color` | `hds/sem/color/surface/floating/{bg,border}` |
| Menu | shadow | `hds/sem/elevation/floating` |
| Menu | radius, border width | `hds/sem/radius/container`, `hds/sem/border/container` |
| Menu | padding | `hds/sem/measure/space/100` |
| Menu | fade in and out | `hds/sem/motion/control/{duration,easing}` |
| Option | `background`, `color` | `hds/sem/color/action/tertiary/{default,hover,active,selected,disabled}/{bg,fg}` (via `action.css`) |
| Option | height, `padding-inline`, `gap` | `hds/sem/measure/control/800`, `hds/sem/measure/space/300`, `hds/sem/measure/space/200` |
| Option | radius | `hds/sem/radius/control` |
| Option | type | `hds/sem/typography/body/*` |
| Check mark | color, size | `hds/sem/color/action/tertiary/selected/fg`, `hds/sem/measure/size/400` |
| Group heading | color, type | `hds/sem/color/content/muted/fg`, `hds/sem/typography/label/*` |
| Group heading | padding | `hds/sem/measure/space/300` inline, `hds/sem/measure/space/200` block |
| Group gap | space between groups | `hds/sem/measure/space/100` |
| Focus ring | outline | `hds/sem/color/focus/ring`, `hds/sem/border/focus`; inset on options |

Notes:

- States come from Base UI data attributes: `data-popup-open` (styled as focus), `data-invalid`, `data-disabled`, `data-placeholder`, and on options `data-highlighted` (hover), `data-selected` (selected), `data-disabled`.
- `data-density` moves the field height and the option height, one step.
- The menu scrolls when it is taller than the space available (`--available-height`).
- The field does not wrap its text. Long text is cut with an ellipsis.
- Context-passive: colors re-resolve from ancestor `data-context` and `data-section`.
- The chevron and check mark are built-in glyphs (`icons.tsx`).
