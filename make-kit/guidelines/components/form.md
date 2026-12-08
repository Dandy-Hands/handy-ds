# Form

`import { Button, TextInput, EmailInput, Field, Fieldset, Form } from 'handy-ds';`

## When to use, when not to

Form holds Fields and Fieldsets, checks them, and gives their values to `onFormSubmit`. Give every input a `name`: the values and the server errors use it. Submit with `<Button type="submit">`. Don't use the native `onSubmit` or `action` — use `onFormSubmit`.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onFormSubmit` | `(values: Record<string, unknown>, eventDetails) => void` | — | Called on submit when every Field is valid. `values` is keyed by input `name`. The page does not reload. |
| `errors` | `Record<string, string \| string[]>` | — | Server errors, keyed by input `name`. Each Field shows its own error. |
| `validationMode` | `'onSubmit' \| 'onBlur' \| 'onChange'` | `'onSubmit'` | When Fields check their values. `onSubmit` — on submit, then again on each change. `onBlur` — when an input loses focus. `onChange` — on each change. |
| `children` | `ReactNode` | — | Fields, Fieldsets, and the submit Button. |
| `className` | `string` | — | Class for the form element. |

## Example

```tsx
const [errors, setErrors] = useState({});

<Form
  errors={errors}
  onFormSubmit={async (values) => {
    const result = await save(values);
    setErrors(result.errors ?? {});
  }}
>
  <Field label="Email">
    <EmailInput name="email" required />
  </Field>
  <Fieldset legend="Shipping address">
    <Field label="Street"><TextInput name="street" /></Field>
    <Field label="City"><TextInput name="city" /></Field>
  </Fieldset>
  <Button type="submit">Save</Button>
</Form>
```
