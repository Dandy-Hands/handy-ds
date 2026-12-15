import { useState } from 'react';
import { Button, Card, Drawer, Stack, Text, TextInput } from 'handy-ds';

export default function SidePanelDrawerExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>Ask AI</Button>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        title="Assistant"
        width="9600"
        actions={
          <>
            <TextInput aria-label="Message" placeholder="Ask about this report" />
            <Button>Send</Button>
          </>
        }
      >
        <Stack gap="300">
          <Card elevation="base" padding="300"><Text>Why did sessions fall?</Text></Card>
          <Card padding="300"><Text>Paid traffic stopped on 4 March.</Text></Card>
        </Stack>
      </Drawer>
    </>
  );
}
