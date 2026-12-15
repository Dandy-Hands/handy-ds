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
