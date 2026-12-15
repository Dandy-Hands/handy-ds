# Select

## Usage

Select picks one value from a fixed list. Use it when the list is known, has more than about five options, and needs no filtering. Don't use it when the user must type to narrow the list or pick many values — use Combobox — or when the list is short — use Radio. Put it in a Field to give it a label and an error message.

## Props

### Select

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | The picked option, when you control it. |
| `defaultValue` | `string` | — | The option that is picked at the start. |
| `onValueChange` | `(value: string) => void` | — | Fires when the user picks a different option. |
| `placeholder` | `ReactNode` | — | Text in the closed field when nothing is picked. |
| `name` | `string` | — | Name of the value when the form is sent. |
| `required` | `boolean` | `false` | The user must pick an option before the form is sent. |
| `disabled` | `boolean` | `false` | The user cannot open the field. |
| `data-density` | `'compact' \| 'default' \| 'comfortable'` | `'default'` | Moves the height of the closed field one step down or up. |
| `children` | `Option` and `OptionGroup` elements | required | The options. Each one must be a direct child. |

### Option

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | required | Value of the option, unique inside its `Select`. |
| `disabled` | `boolean` | `false` | The user cannot pick the option. |
| `children` | `ReactNode` | required | Content of the option: text, or an icon and text. The closed field shows the same content. |

### OptionGroup

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | required | Heading of the group. |
| `children` | `Option` elements | required | The options of the group. |

## Examples

```tsx
<Field label="Fruit">
  <Select name="fruit" placeholder="Pick a fruit">
    <Option value="apple">Apple</Option>
    <Option value="banana">Banana</Option>
    <Option value="cherry" disabled>Cherry</Option>
  </Select>
</Field>
```

```tsx
<Select value={food} onValueChange={setFood} placeholder="Pick a food">
  <OptionGroup label="Fruit">
    <Option value="apple">Apple</Option>
  </OptionGroup>
  <OptionGroup label="Vegetable">
    <Option value="leek">Leek</Option>
  </OptionGroup>
</Select>
```

## Contexts

Honors the theme's context overrides: set `data-context="on-primary"` (on a colored ground), `data-context="default"` (back to normal colors), or `data-section="hero"` on any ancestor and the field, menu, and options re-resolve automatically.
