# Header

`import { NavigationMenu, Text, Inline, Header } from 'handy-ds';`

## When to use, when not to

Header is the band at the top of a page, rendered as a `<header>` element. Use it once per page for the site title, the logo, and the main navigation. Don't use it for the heading of a card or a section (use Section or Card).

## Props

Header takes every prop of [Section](section.md), plus one more. The default `paddingBlock` is `"400"`, not `"1600"`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sticky` | `boolean` | `false` | The header stays at the top of the screen while the page scrolls. It has a shadow to separate it from the content beneath. |
| `surface` | `"sunken" \| "base" \| "primary" \| "secondary"` | `"base"` | Background color. `sunken` — below the page. `base` — the page. `primary`, `secondary` — the brand color; text and controls inside switch to their on-brand colors. |
| `gradient` | `{ to, direction }` | — | The background runs from `surface` to the `to` level. `to`: `"sunken" \| "base"`, a level of the same color as `surface`. `direction`: `"to-bottom" \| "to-top" \| "to-start" \| "to-end"`. |
| `media` | `{ type: "image", src, fit, position }` or `{ type: "video", src, poster, fit, position }` | — | A background image or video. `fit`: `"cover"` — fill the band and crop. `"contain"` — show the whole picture. `position`: a keyword such as `"center"` or `"top"`. A video needs `poster`. It is muted and loops, and it stays paused for users who prefer reduced motion. |
| `scrim` | `{ tone, strength, direction? }` | — | A layer over `media` that keeps text readable. `tone`: `"dark"` — a dark layer, and the text inside turns light. `"light"` — a light layer, and the text inside turns dark. `strength`: `"subtle"` — decorative, no contrast guarantee. `"medium"` — large text only. `"strong"` — body text. `direction`: as `gradient`; absent — an even layer. Always set `scrim` with `media`. |
| `background` | `ReactNode` | — | A custom layer behind the content, such as a canvas scene. It ignores pointer input and is hidden from screen readers. |
| `paddingBlock` | space step or `"none"`, or `{ base, sm, md, lg, xl }` of these | `"400"` | Space above and below the content. |
| `paddingInline` | space step or `"none"`, or `{ base, sm, md, lg, xl }` of these | `"400"` | Space at the left and right edges. |
| `contentWidth` | `"default" \| "narrow" \| "full"` | `"default"` | Maximum width of the content column. `default` — the page content width. `narrow` — a narrower width for reading. `full` — no maximum. |
| `height` | `"auto" \| "screen"` or a CSS length such as `"60svh"` | `"auto"` | Height of the band. `screen` — the full screen height. Content can be clipped; prefer `minHeight`. |
| `minHeight` | same as `height` | `"auto"` | Smallest height of the band. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Vertical position of the content when the band is taller than the content. |
| `render` | `ReactElement \| (props, state) => ReactElement` | — | Replaces the rendered element. |
| `children` | `ReactNode` | — | The content. |

## Example

```tsx
<Header sticky paddingBlock="400">
  <Inline justify="between">
    <Text variant="headline">Acme</Text>
    <NavigationMenu.Root>…</NavigationMenu.Root>
  </Inline>
</Header>
```
