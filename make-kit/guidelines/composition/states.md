# Empty, loading, error, no permission

There are no state components. Compose each state. Show it in place of the content, inside the same `Card` or `Section`.

## Empty

Say what is missing and give one action.

```tsx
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
```

## Loading

Use `Progress` with `value={null}`. For a button action, use `loading` on the `Button`. There is no skeleton or spinner component.

```tsx
import { Progress } from 'handy-ds';

export default function StateLoadingExample() {
  return (
    <Progress.Root value={null}>
      <Progress.Label>Loading reports</Progress.Label>
      <Progress.Track><Progress.Indicator /></Progress.Track>
    </Progress.Root>
  );
}
```

## Error

```tsx
import { Alert, Button, Stack, Text } from 'handy-ds';

export default function StateErrorExample() {
  return (
    <Alert sentiment="danger" heading="Reports did not load">
      <Stack gap="200" align="start">
        <Text>Check your connection. Then try again.</Text>
        <Button variant="secondary" onClick={() => {}}>Try again</Button>
      </Stack>
    </Alert>
  );
}
```

## No permission

Say who can give access. Do not show a disabled copy of the page.

```tsx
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
```
