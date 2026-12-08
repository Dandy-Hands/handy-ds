# Setup

## Install

```sh
npm install handy-ds react@^19 react-dom@^19
```

React 19 is required.

Remove Tailwind if the project has it: the packages, the Vite or PostCSS plugin, and the `@import 'tailwindcss'` line. Its reset can override component styles.

## CSS imports

Import these in the app entry file, in this order:

```tsx
import 'handy-ds/fonts.css';   // Inter, Source Serif 4, Material Symbols Outlined
import 'handy-ds/styles.css';  // component styles
import 'handy-ds/theme.css';   // default theme tokens
```

All three are necessary. Without the icon font, icons and checkboxes show as words.

## Providers

Only toasts need a provider. Put one `ToastProvider` around the app. There is no theme provider.

```tsx
import { ToastProvider } from 'handy-ds';

<ToastProvider>
  <App />
</ToastProvider>
```

## Brand colors

A theme comes from drivers (the theme inputs). Never override `--hds-*` variables by hand.

To change the brand, do **not** import `handy-ds/theme.css`. Build the theme in the app entry file:

```tsx
import { buildTheme } from 'handy-ds/tokens';

const { css, contrast } = buildTheme({
  color: { primary: '#0f766e', secondary: '#be185d' },
});
const style = document.createElement('style');
style.textContent = css;
document.head.append(style);
if (contrast.length) console.warn('Theme contrast failures', contrast);
```

A contrast failure means that some text is hard to read. Change the colors or add a pick (below).

A project with its own build step can write a file in place of the code above:

```sh
npx hds-theme theme.config.js > src/theme.css
```

`theme.config.js` default-exports the same object that `buildTheme` takes.

## Other drivers

| Driver | Values |
|---|---|
| `color.secondary` | Any CSS color. Optional. |
| `mode` | `'light'`, `'dark'`, `'system'` |
| `density` | `'compact'`, `'default'`, `'comfortable'` |
| `typography.family.heading`, `.body`, `.mono` | CSS font stacks. Load your own font files. |
| `radius.control`, `.container`, `.indicator` | `'none'`, `'050'`, `'100'`, `'200'`, `'300'`, `'400'`, `'600'`, `'round'` |
| `shadow.strength` | `0` flat, `1` default, `2` heavy |
| `motion.duration` | `0` no motion, `1` default |

## Picks

A pick sets the palette color that one color token uses. The key is the token name without `hds/sem/color/`.

```js
picks: { 'action/primary/default/bg': 'secondary/600', 'action/primary/default/border': 'secondary/600' }
```

Values: `primary`, `secondary`, `neutral`, `danger`, `warning`, `success` or `info`, then `/` and a stop from `50` to `950`. `white`, `black` and `transparent` also work.
