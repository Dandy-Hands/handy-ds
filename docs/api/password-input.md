# PasswordInput

## Usage

PasswordInput is a single-line field for a password. It starts hidden and has a button that shows or hides the text. Wrap it in a `Field` when it has a visible label. For a bare PasswordInput, give it an `aria-label`. Pass `autoComplete="new-password"` on a sign-up or change-password form. Don't use it for a value that is not secret — use TextInput. To show strength or rules, read the value with `onValueChange` and show the result in your own markup.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `start` | `ReactNode` | — | Content before the text, such as a lock icon. |
| `value` / `defaultValue` | `string` | `''` | The controlled / initial text. |
| `onValueChange` | `(value: string, eventDetails) => void` | — | Called when the text changes. |
| `autoComplete` | `string` | `'current-password'` | Tells the browser which password to offer. Use `'new-password'` for a new password. |
| `placeholder` | `string` | — | Hint text shown when the field is empty. |
| `disabled` | `boolean` | `false` | Makes the field and its button visible but inert. |
| `readOnly` | `boolean` | `false` | Shows the text but blocks changes. The show/hide button still works. |
| `required` | `boolean` | `false` | The field must have text before the form submits. |
| `name` | `string` | — | Identifies the field on form submission. |
| `className` | `string` | — | Class for the outer frame. |
| `data-density` | `'compact' \| 'default' \| 'comfortable'` | `'default'` | Moves the height and padding one step down or up the `measure/control` scale. The text size does not change. |
| `render` | `ReactElement \| (props, state) => ReactElement` | — | Replaces the rendered input element. |

All other standard input attributes (`id`, `maxLength`, `aria-*`, ...) and `ref` are also accepted. `ref` points to the input element. The field takes no `type`, `end`, or `style`. The show/hide button takes no props.

## Examples

```tsx
<Field label="Password">
  <PasswordInput required />
</Field>
```

```tsx
<PasswordInput aria-label="New password" autoComplete="new-password" start={<Icon>lock</Icon>} />
```

## Contexts

Honors the theme's context overrides: set `data-context="on-primary"` (on a colored ground), `data-context="default"` (back to normal colors), or `data-section="hero"` on any ancestor and PasswordInput's tokens re-resolve automatically.
