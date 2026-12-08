# Side panel

## Panel that opens over the page

Use `Drawer`. It blocks the page while open. It has no chat message component: compose messages from `Card` and `Text`.

```tsx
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
```

## Panel that stays beside the page

Use this when the user must read the page and the chat together. Use `Grid` with an `Aside`.

```tsx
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
```
