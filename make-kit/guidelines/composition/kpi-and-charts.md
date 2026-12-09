# KPI card and charts

## KPI card

There is no KPI component. Compose one. Show the change with an arrow icon, a sign and a tone.

```tsx
import { Card, Icon, Stack, Text, Tiles } from 'handy-ds';

export default function KpiCardExample() {
  return (
    <Tiles minTileWidth="6400">
      <Card>
        <Stack gap="100">
          <Text variant="label" tone="muted">Sessions</Text>
          <Text variant="display" size="sm" render={<span />}>12,480</Text>
          <Text variant="caption" tone="success"><Icon>trending_up</Icon> +8% from last month</Text>
        </Stack>
      </Card>
    </Tiles>
  );
}
```

Use `tone="danger"` and `trending_down` for a bad change. A rise is not always good: cost that rises is `danger`.

## Charts

Handy DS has no chart component. Draw a simple line, bar or donut chart as inline SVG in a `Card`.

- Series colors: `var(--hds-sem-color-graphic-categorical-1)` to `-8`, in order.
- Grid lines: `var(--hds-sem-color-graphic-divider-default)`.
- Labels: `var(--hds-sem-color-content-muted-fg)`.
- Give the `svg` `role="img"` and an `aria-label`. Add a legend in text.

Tell the user that the chart is a placeholder.
