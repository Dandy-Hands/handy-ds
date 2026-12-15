# Switch

`import { Switch } from 'handy-ds';`

## When to use, when not to

Switch is an on/off control whose change applies the moment it flips. Use it for a preference or a visibility flag. Put its label in `children`. Don't use it when the value is submitted with a form — use Checkbox. Don't use it to pick one option from several — use Radio.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | `false` | The controlled / initial on state. |
| `onCheckedChange` | `(checked: boolean, eventDetails) => void` | — | Called when the switch flips. |
| `disabled` | `boolean` | `false` | Makes the switch visible but inert. |
| `readOnly` | `boolean` | `false` | Shows the state but blocks changes. |
| `required` | `boolean` | `false` | The switch must be on before the form submits. |
| `name` | `string` | — | Identifies the field on form submission. |
| `value` | `string` | — | The value submitted when the switch is on. |
| `render` | `ReactElement \| (props, state) => ReactElement` | — | Replaces the rendered element. |
| `children` | `ReactNode` | — | The label beside the switch. The switch draws its own `<label>` around both. |

All other standard attributes (`id`, `form`, `aria-*`, ...) and `ref` are also accepted. The switch takes no `className` or `style`.

## Example

```tsx
<Switch defaultChecked>Email notifications</Switch>
```
