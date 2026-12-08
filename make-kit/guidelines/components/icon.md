# Icon

`import { Icon } from 'handy-ds';`

## When to use, when not to

Icon shows one icon, either an SVG or a glyph name, in a text color or a status color and at a set size. An SVG must use `currentColor` for its stroke or fill. Don't use it for content images — use `<img>`. Leave `tone` unset inside a Button or Alert so the icon matches the text around it.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'strong' \| 'default' \| 'muted' \| 'accent' \| 'danger' \| 'warning' \| 'success' \| 'info'` | inherits the surrounding text color | Icon color. `strong` — emphasized text color. `default` — normal text color. `muted` — secondary, quieter color. `accent` — brand accent. `danger` — error status. `warning` — caution status. `success` — positive status. `info` — neutral information status. |
| `size` | `'sm' \| 'md' \| 'lg'` | the surrounding font size | Icon box size, the same names as Text. `sm` 20px, `md` 24px, `lg` 32px. Density does not change it. |
| `fill` | `boolean` | `false` | Draws a glyph name filled instead of outlined. Has no effect on an SVG. |
| `label` | `string` | none — the icon is hidden from assistive tech | Accessible name for an icon that carries meaning on its own. |
| `children` | `ReactElement \| string` | — | The icon. An SVG element, or a glyph name such as `'search'`. |

All standard attributes (`id`, `aria-*`, `className`, ...) are also accepted.

## Example

```tsx
<Icon label="Search">search</Icon>
```
