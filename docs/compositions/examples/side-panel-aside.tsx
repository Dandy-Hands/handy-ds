import { Aside, Button, Card, Grid, Stack, Text, TextArea } from 'handy-ds';

export default function SidePanelAsideExample() {
  return (
    <Grid cols={{ base: 1, lg: 4 }}>
      <Grid.Item colSpan={{ base: 1, lg: 3 }}>
        <Card><Text>Report content</Text></Card>
      </Grid.Item>
      <Grid.Item>
        <Aside width="full" surface="raised" sticky aria-label="Assistant">
          <Stack gap="300">
            <Text variant="label">Assistant</Text>
            <TextArea aria-label="Message" autoGrow />
            <Button>Send</Button>
          </Stack>
        </Aside>
      </Grid.Item>
    </Grid>
  );
}
