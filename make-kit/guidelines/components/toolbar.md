# Toolbar

`import { Toolbar } from 'handy-ds';`

## When to use, when not to

Toolbar is a bar of controls for a region — buttons, links, a small input, and separators — with arrow-key navigation between them. Use it for an editor bar or a control strip over the content it acts on. Don't use it for site navigation — use NavigationMenu.

## Props

No handy-ds props. `Toolbar.Button` and `Toolbar.Link` are Action `tertiary`; `Toolbar.Input` is size `800`; `Toolbar.Separator` is a Divider.

## Example

```tsx
<Toolbar.Root>
  <Toolbar.Button>Cut</Toolbar.Button>
  <Toolbar.Button>Copy</Toolbar.Button>
  <Toolbar.Separator />
  <Toolbar.Input placeholder="Search" />
</Toolbar.Root>
```
