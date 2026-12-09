# Page layout

An app page has a `Header` with the navigation, then a `Section` with the content. There is no sidebar component. Use top navigation.

```tsx
import { Avatar, Flex, Header, NavigationMenu, Section, Stack, Text } from 'handy-ds';

export default function PageExample() {
  return (
    <>
      <Header contentWidth="full" paddingBlock="200">
        <Flex align="center" justify="between" gap="400">
          <Text variant="headline" size="sm">Report Center</Text>
          <NavigationMenu.Root>
            <NavigationMenu.List>
              <NavigationMenu.Item><NavigationMenu.Link href="#reports" active>Reports</NavigationMenu.Link></NavigationMenu.Item>
              <NavigationMenu.Item><NavigationMenu.Link href="#clients">Clients</NavigationMenu.Link></NavigationMenu.Item>
            </NavigationMenu.List>
          </NavigationMenu.Root>
          <Avatar.Root size="sm"><Avatar.Fallback>RC</Avatar.Fallback></Avatar.Root>
        </Flex>
      </Header>
      <Section paddingBlock="600">
        <Stack gap="600">
          <Text variant="headline" render={<h1 />}>Reports</Text>
        </Stack>
      </Section>
    </>
  );
}
```

## Spacing

Components have no outer margin. The parent layout sets the space with `gap`.

| Between | `gap` |
|---|---|
| Page blocks | `"600"` |
| Cards, form fields | `"400"` |
| Buttons in a row | `"200"` |
| A title and its caption | `"100"` |

`Card` does not space its children. Put a `Stack` inside it.

Choose `Stack` (column), `Inline` (wrapping row) or `Tiles` (equal cards) first. Use `Flex` or `Grid` only when none of them fits.
