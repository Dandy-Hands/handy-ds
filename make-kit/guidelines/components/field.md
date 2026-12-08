# Field

`import { EmailInput, Field } from 'handy-ds';`

## When to use, when not to

Field is one form value with its label, help text, and error message. Wrap each labelled input in a Field. Put `name`, `required`, `disabled`, and the value on the input, not on Field. Don't put two inputs in one Field — use a Fieldset for a group. For a Checkbox, Switch, or Radio, omit `label`: the control takes its label as `children`.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Text above the input. |
| `description` | `ReactNode` | — | Help text below the input. |
| `error` | `ReactNode` | — | The message when the field is not valid, for any cause. Without it, Field shows the message from `validate`, or the browser message. |
| `invalid` | `boolean` | — | Marks the field not valid, for example from a server result. Shows `error`. |
| `validate` | `(value, formValues) => string \| string[] \| null \| Promise<string \| string[] \| null>` | — | Checks the value. Return a message for each cause, or `null` when the value is valid. |
| `children` | `ReactNode` | — | The one input. |
| `className` | `string` | — | Class for the outer element. |

## Example

```tsx
<Field label="Email" description="We never share it." error="Enter a valid email.">
  <EmailInput name="email" required />
</Field>
```
