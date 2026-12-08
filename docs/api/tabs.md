# Tabs

## Usage

Tabs show one of several views in the same place, with a row of tab buttons to switch between them. Use `Tabs` with one `Tab` for each view. Don't use them to move between pages (use NavigationMenu), or when several sections can be open at once (use Accordion).

## Props

### Tabs

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | The open tab, when you control it. |
| `defaultValue` | `string` | first enabled tab | The tab that is open at the start. |
| `onValueChange` | `(value: string) => void` | — | Fires when the user opens a different tab. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | `horizontal` puts the content below the tab row. `vertical` puts the content beside a column of tabs. |
| `aria-label` | `string` | — | Names the tab row for screen readers. Give it when no visible heading names the tabs. |
| `children` | `Tab` elements | — | Each `Tab` must be a direct child. |

### Tab

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | required | Name of the tab, unique inside its `Tabs`. |
| `label` | `ReactNode` | required | Content of the tab button: text, or text with an icon or a count. |
| `disabled` | `boolean` | `false` | The user cannot open the tab. |
| `children` | `ReactNode` | — | Content that shows when the tab is open. It stays in the page while hidden. |

## Examples

```tsx
<Tabs aria-label="Product">
  <Tab value="overview" label="Overview">
    …
  </Tab>
  <Tab value="details" label="Details">
    …
  </Tab>
</Tabs>
```

```tsx
<Tabs value={folder} onValueChange={setFolder} orientation="vertical" aria-label="Mail">
  <Tab value="inbox" label={<><Icon>mail</Icon> Inbox (3)</>}>
    …
  </Tab>
  <Tab value="sent" label="Sent" disabled>
    …
  </Tab>
</Tabs>
```

## Contexts

Tab buttons follow the theme's context overrides (`data-context`, `data-section`) on any ancestor.
