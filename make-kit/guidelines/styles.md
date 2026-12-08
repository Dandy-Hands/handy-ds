# Styles

Components carry their styles. Choose the look with props. `handy-ds/styles.css` and the theme do the rest.

## Page defaults

The theme styles `body`: background, text color and body type. Do not add a CSS reset.

## Color areas

Set these attributes on any element. All components inside change color by themselves.

| Attribute | Result |
|---|---|
| `data-mode="dark"` or `"light"` | Dark or light area |
| `data-context="on-primary"` or `"on-secondary"` | Area on a brand color |
| `data-context="default"` | Normal colors again inside a brand area |

`<Section surface="primary">` sets the context itself. Put forms in a `data-context="default"` card inside a brand area.

Overlays (dialog, drawer, popover, tooltip, toast) use the page colors, not the colors of the area around the trigger.

## Density

`data-density="compact"` or `"comfortable"` on an area changes control heights and spacing. Use `compact` for tables and toolbars. Controls have no `size` prop. `Text`, `Icon` and `Avatar` take `size="sm" | "md" | "lg"`.

## App CSS

Use layout components first. Write app CSS only for a layout that they cannot do. Use token variables in it (see [tokens.md](tokens.md)).

## Motion

Use `Animate` for content that enters the page. Do not write keyframes or transitions.
