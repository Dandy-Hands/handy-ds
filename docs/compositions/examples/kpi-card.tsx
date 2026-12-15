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
