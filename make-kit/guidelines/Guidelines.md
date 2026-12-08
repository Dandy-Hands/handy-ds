# Handy DS

Handy DS is a React component library with its own CSS. Build every screen with its components.

## Rules

1. Import UI from `handy-ds`. Do not write your own button, input, card, table, dialog or layout wrapper.
2. Never use Tailwind or utility classes. Do not install Tailwind or a different UI library (shadcn/ui, MUI, Radix).
3. Never restyle a component with `className` or `style`.
4. Never write a hex color, a pixel size or a font name. Use component props, then `--hds-sem-*` variables.
5. Use only the props in the component files. Do not invent props, variants or tokens.
6. If no component fits, compose existing components. Then tell the user what is missing.

## Read next

| File | Read it when |
|---|---|
| [setup.md](setup.md) | Before the first screen: install, CSS imports, provider, brand colors |
| [composition.md](composition.md) | You lay out a page, a form, a table, a KPI card, a panel or a state |
| [styles.md](styles.md) | You need dark mode, a colored section, density or app CSS |
| [tokens.md](tokens.md) | You write app CSS or draw a chart |
| `components/<name>.md` | Before you use a component |

## Components

- Actions: [button](components/button.md), [link-button](components/link-button.md), [toggle](components/toggle.md), [toolbar](components/toolbar.md)
- Form controls: [text-input](components/text-input.md), [text-area](components/text-area.md), [number-input](components/number-input.md), [email-input](components/email-input.md), [password-input](components/password-input.md), [phone-input](components/phone-input.md), [url-input](components/url-input.md), [search-input](components/search-input.md), [otp-input](components/otp-input.md), [checkbox](components/checkbox.md), [radio](components/radio.md), [switch](components/switch.md), [slider](components/slider.md), [select](components/select.md), [combobox](components/combobox.md)
- Form structure: [field](components/field.md), [fieldset](components/fieldset.md), [form](components/form.md)
- Navigation: [tabs](components/tabs.md), [menu](components/menu.md), [navigation-menu](components/navigation-menu.md)
- Overlays: [dialog](components/dialog.md), [alert-dialog](components/alert-dialog.md), [drawer](components/drawer.md), [popover](components/popover.md), [tooltip](components/tooltip.md), [preview-card](components/preview-card.md)
- Feedback: [alert](components/alert.md), [toast](components/toast.md), [meter](components/meter.md), [progress](components/progress.md)
- Content: [text](components/text.md), [icon](components/icon.md), [avatar](components/avatar.md), [separator](components/separator.md), [card](components/card.md), [accordion](components/accordion.md), [carousel](components/carousel.md), [table](components/table.md)
- Layout: [stack](components/stack.md), [inline](components/inline.md), [tiles](components/tiles.md), [flex](components/flex.md), [grid](components/grid.md)
- Page: [section](components/section.md), [header](components/header.md), [footer](components/footer.md), [aside](components/aside.md), [animate](components/animate.md)

There is no Badge, chart, KPI card, data grid, pagination, skeleton, spinner, empty state, date picker or sidebar component. See [composition.md](composition.md).
