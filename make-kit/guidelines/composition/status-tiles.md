# Status tiles

A row of counts at the top of a list. Each tile shows one status: a label, an icon, a number and a short description.

- Use status tiles for counts by status. Use a KPI card for one number and its change over time.
- Make a tile a button only if a click filters the list below. Without a filter, use a plain `Card`.
- A second click on the selected tile removes the filter.
- Show 3 to 5 tiles.

```tsx
import { useState } from 'react';
import { Card, Icon, Inline, Stack, Text, Tiles } from 'handy-ds';

export default function StatusTilesExample() {
  const [selected, setSelected] = useState('');

  const tiles = [
    { label: 'Needs attention', value: '5', caption: 'Warnings or errors', icon: 'error', tone: 'danger' },
    { label: 'In review', value: '12', caption: 'Waiting for sign-off', icon: 'rate_review', tone: 'info' },
    { label: 'Ready to send', value: '10', caption: 'Approved reports', icon: 'outbox', tone: 'success' },
    { label: 'Sent', value: '60 of 87', caption: 'This cycle', icon: 'check_circle', tone: 'success' },
  ] as const;

  return (
    <Tiles minTileWidth="6400">
      {tiles.map((tile) => (
        <Card
          key={tile.label}
          elevation={selected === tile.label ? 'floating' : 'base'}
          padding="400"
          render={<button type="button" aria-pressed={selected === tile.label} />}
          onClick={() => setSelected(selected === tile.label ? '' : tile.label)}
        >
          <Stack gap="100" align="center">
            <Inline gap="200">
              <Text variant="label" tone="muted">{tile.label}</Text>
              <Icon tone={tile.tone}>{tile.icon}</Icon>
            </Inline>
            <Text variant="display" size="sm" render={<span />}>{tile.value}</Text>
            <Text variant="caption" tone="muted">{tile.caption}</Text>
          </Stack>
        </Card>
      ))}
    </Tiles>
  );
}
```
