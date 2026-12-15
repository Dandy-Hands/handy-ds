import { Button, Card, Icon, Stack, Text } from 'handy-ds';

export default function StateEmptyExample() {
  return (
    <Card>
      <Stack gap="200" align="center">
        <Icon size="lg" tone="muted">inbox</Icon>
        <Text variant="headline" size="sm">No reports</Text>
        <Text tone="muted">Create a report to see it here.</Text>
        <Button>New report</Button>
      </Stack>
    </Card>
  );
}
