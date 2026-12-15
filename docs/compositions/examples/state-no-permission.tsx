import { Card, Icon, LinkButton, Stack, Text } from 'handy-ds';

export default function StateNoPermissionExample() {
  return (
    <Card>
      <Stack gap="200" align="center">
        <Icon size="lg" tone="muted">lock</Icon>
        <Text variant="headline" size="sm">You cannot see this report</Text>
        <Text tone="muted">Ask an account administrator for access.</Text>
        <LinkButton href="#reports">Back to reports</LinkButton>
      </Stack>
    </Card>
  );
}
