# Accordion

`import { Accordion } from 'handy-ds';`

## When to use, when not to

Accordion shows and hides sections in place. Use it for an FAQ, or long content the user scans before opening. Don't use it when exactly one section shows at a time in a fixed region — use Tabs.

## Props

### Accordion.Root

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `any[]` | — | The controlled / initial open sections. |
| `onValueChange` | `(value, eventDetails) => void` | — | Fires when a section opens or closes. |
| `multiple` | `boolean` | `false` | Lets several sections stay open at once. |
| `disabled` | `boolean` | `false` | Ignores interaction on the whole accordion. Also on Trigger. |

### Accordion.Trigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `any` | — | Identifies the section; matches the panel's `value`. |

`children` holds part content on every part, and `render` (`ReactElement \| (props, state) => ReactElement`) replaces the rendered element on any part. All standard attributes (`id`, `aria-*`, ...) are also accepted.

## Example

```tsx
<Accordion.Root>
  <Accordion.Item>
    <Accordion.Header><Accordion.Trigger>Shipping</Accordion.Trigger></Accordion.Header>
    <Accordion.Panel>Ships in 2–3 days.</Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item>
    <Accordion.Header><Accordion.Trigger>Returns</Accordion.Trigger></Accordion.Header>
    <Accordion.Panel>Free within 30 days.</Accordion.Panel>
  </Accordion.Item>
</Accordion.Root>
```
