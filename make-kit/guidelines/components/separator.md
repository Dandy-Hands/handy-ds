# Separator

`import { Text, Separator, Card } from 'handy-ds';`

## When to use, when not to

Separator is a line that marks a boundary between two groups of content. Use it only where spacing alone does not show that one group stops and the next starts. Don't use it for decoration; screen readers announce every Separator.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Line direction. `horizontal`: a line across the width, between stacked groups. `vertical`: an upright line that fills the row height, between groups in a row. |
| `tone` | `'default' \| 'strong'` | `'default'` | Line color. `default`: the standard divider. `strong`: more contrast, for a boundary that must stand out. |

Separator accepts no other props. Set the space around it with the `gap` of its parent layout.

## Example

```tsx
<Card>
  <Text variant="headline" render={<h3 />}>Billing</Text>
  <Separator />
  <Text>Invoiced monthly.</Text>
</Card>
```
