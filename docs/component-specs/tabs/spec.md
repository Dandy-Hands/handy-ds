# Internal Spec: Tabs

Status:
- spec: reviewed
- code: built
- figma: built
- docs: built

- Date: 2026-12-07
- Interview: `interview-guide-2026-12-07.md` (dry run: `interview-guide-2026-09-23.md`)
- Base UI version documented from: `@base-ui/react` 1.8.0 (`@base-ui/react/tabs`)

## Description

Tabs is a row of tab buttons with the content of the open tab below it (vertical: beside it). The buttons look like navigation links with an underline on the open one. Each `Tab` holds its button content (`label`) and its panel content (`children`).

## Usage

- Do use Tabs for peer views of one region.
- Don't use it to move between pages. Use NavigationMenu.
- Don't use it when several sections can be open at once. Use Accordion.
- Do put each `Tab` directly inside `Tabs`. A custom component that wraps `Tab` does not work.
- Do give `Tabs` an `aria-label` when no visible heading names the tabs.

## Base UI API

Exports are flat: `Tabs` and `Tab`. `Tabs.Root`, `List`, `Indicator`, and `Panel` are not exported; `Tabs` draws them. No backwards compatibility.

| Base UI member | Decision |
| --- | --- |
| `Root` `value`, `defaultValue`, `onValueChange` | Exposed on `Tabs`. Values are strings. |
| `Root` `orientation` | Exposed on `Tabs`. |
| `Tab` `value` | Exposed on `Tab`. Required. Also passed to the panel. |
| `Tab` `disabled` | Exposed on `Tab`. |
| `List` `activateOnFocus` | Omitted. Default `false`. |
| `List` `loopFocus` | Omitted. Default `true`. |
| `Panel` `keepMounted` | Omitted. Always `true`. |
| `Indicator` `renderBeforeHydration` | Omitted from the API. Set it to `true` if it causes no error with server rendering. |
| `Tab` `nativeButton` | Omitted. |
| `className`, `style`, `render` | Omitted. Same recorded break of API conventions section 1 as Button and Toggle. |

## Extension API

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `Tab` | `label` | `ReactNode` | required | Content of the tab button. |
| `Tab` | `children` | `ReactNode` | none | Content of the panel. |

`label` breaks the "no shortcut props" rule of API conventions section 1 on purpose, like the overlays and Field: one component with content props (user, 2026-12-07).

Rules for the code:

- `Tabs` reads the props of its direct `Tab` children. It draws one `List` with the tabs and one `Indicator`, then the panels. `false` and `null` children are skipped. `Tab` renders nothing by itself.
- With no `value` and no `defaultValue`, the first enabled tab is open, also in server HTML.
- `aria-label` and `aria-labelledby` on `Tabs` go to the tab row. Other rest props and `ref` go to the root.

## Token mapping

| Part | Property | Token |
| --- | --- | --- |
| Tab row | edge (bottom; vertical: inline end) | `hds/sem/color/graphic/divider/default`, `hds/sem/border/divider` |
| Tab row | `gap` | `hds/sem/measure/space/200` |
| Tab button | `background`, `color` | `hds/sem/color/action/tertiary/{default,hover,active,selected,disabled}/{bg,fg}` (via `action.css`) |
| Tab button | height | `hds/sem/measure/control/1000` |
| Tab button | `padding-inline`; `gap` inside `label` | `hds/sem/measure/space/400`; `hds/sem/measure/space/200` |
| Tab button | radius (top corners; vertical: start corners) | `hds/sem/radius/control` |
| Tab button | type | `hds/sem/typography/label/size/md` and the other `label` tokens |
| Indicator | `background` | `hds/sem/color/action/primary/selected/bg` |
| Indicator | thickness | `hds/sem/measure/space/050` |
| Indicator | motion | `hds/sem/motion/control/{duration,easing}` |
| Panel | space from the row (block start; vertical: inline start) | `hds/sem/measure/space/400` |
| Panel | color, type | none; inherits |
| Focus ring | outline | `hds/sem/color/focus/ring`, `hds/sem/border/focus`, inset on tab buttons |

Notes:

- The selected state is `[data-active]`.
- `data-density` moves the tab height and spacing.
- A tab row that is too wide scrolls (`overflow-x: auto`). The focused tab must scroll into view, and the indicator must scroll with the row.
- A tab button does not wrap its text.
- Context-passive: colors re-resolve from ancestor `data-context` and `data-section`.
