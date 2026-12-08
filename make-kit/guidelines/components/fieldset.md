# Fieldset

`import { TextInput, Field, Fieldset } from 'handy-ds';`

## When to use, when not to

Fieldset is a heading over a group of Fields that belong together, such as an address. Use it when two or more Fields answer one question or describe one thing, and always give it a `legend`. Don't use it for one Field — use Field. Don't use it only for space between Fields — use Stack.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `legend` | `ReactNode` | — | The group heading. Screen readers read it before each input in the group. |
| `disabled` | `boolean` | `false` | Disables every input in the group. |
| `children` | `ReactNode` | — | The Fields in the group. |
| `className` | `string` | — | Class for the outer element. |

## Example

```tsx
<Fieldset legend="Shipping address" disabled={sameAsBilling}>
  <Field label="Street"><TextInput name="street" autoComplete="street-address" /></Field>
  <Field label="City"><TextInput name="city" autoComplete="address-level2" /></Field>
  <Field label="ZIP"><TextInput name="zip" autoComplete="postal-code" /></Field>
</Fieldset>
```
