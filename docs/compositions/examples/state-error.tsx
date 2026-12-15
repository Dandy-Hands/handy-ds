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
