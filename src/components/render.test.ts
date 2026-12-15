// Server-renders components through Vite (it compiles .tsx and stubs CSS imports, which
// node can't) and checks the hds classes and Base UI state attributes land in the markup.
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  configFile: false,
  logLevel: 'silent',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
});
after(() => server.close());
const hds = await server.ssrLoadModule('/src/index.ts');
const html = (el: ReturnType<typeof h>) => renderToString(el);

test('Button: Base UI button with action classes and variant', () => {
  const out = html(h(hds.Button, { variant: 'secondary' }, 'Save'));
  assert.match(out, /<button[^>]*class="hds-button hds-action"[^>]*>Save<\/button>/);
  assert.match(out, /data-variant="secondary"/);
  assert.match(html(h(hds.Button, { disabled: true }, 'x')), /disabled/);
  assert.match(html(h(hds.Button, { width: 'full' }, 'x')), /data-width="full"[^>]*/);
});

test('every component renders with its hds classes', () => {
  const H = hds;
  const cases: [string, ReturnType<typeof h>, RegExp[]][] = [
    ['Carousel', h(H.Carousel, { 'aria-label': 'Stories' }, h(H.Carousel.Slide, null, 'a'), h(H.Carousel.Slide, null, 'b')),
      [/<section[^>]*aria-roledescription="carousel"[^>]*class="hds-carousel"/, /aria-label="1 of 2"/, /aria-label="Previous slide"/, /aria-label="Go to slide 2"/, /inert=""/]],
    ['TextInput', h(H.TextInput, { 'data-density': 'compact', placeholder: 'x', start: 's', end: 'e' }),
      [/<div[^>]*class="hds-control hds-text-input"[^>]*data-density="compact"/, /hds-text-input__start/, /<input[^>]*type="text"[^>]*class="hds-control__input"/, /hds-text-input__end/]],
    ['PasswordInput', h(H.PasswordInput, { start: 's' }),
      [/hds-control hds-text-input"/, /<input[^>]*type="password"/, /autoComplete="current-password"|autocomplete="current-password"/, /aria-pressed="false"/, /aria-label="Show password"/, />visibility</]],
    ['SearchInput', h(H.SearchInput, { defaultValue: 'q' }),
      [/hds-control hds-text-input hds-search-input"/, /<input[^>]*type="search"/, /inputMode="search"|inputmode="search"/, />search</, /aria-label="Clear search"/, />close</]],
    ['EmailInput', h(H.EmailInput, null),
      [/hds-control hds-text-input"/, /<input[^>]*type="email"/, /inputMode="email"|inputmode="email"/, /autoComplete="email"|autocomplete="email"/, /pattern="/, />mail</]],
    ['PhoneInput', h(H.PhoneInput, { name: 'tel', defaultValue: '2025550123' }),
      [/hds-control hds-text-input"/, /<input[^>]*type="tel"/, /value="\(202\) 555-0123"/, /inputMode="tel"|inputmode="tel"/, /autoComplete="tel-national"|autocomplete="tel-national"/, /pattern="/, /placeholder="\(555\) 555-5555"/, />phone</, /type="hidden"[^>]*value="2025550123"/]],
    ['UrlInput', h(H.UrlInput, null),
      [/hds-control hds-text-input"/, /<input[^>]*type="url"/, /inputMode="url"|inputmode="url"/, /autoComplete="url"|autocomplete="url"/, /pattern="https\?:\/\/\\S\+"/, />link</]],
    ['TextArea', h(H.TextArea, { rows: 4, autoGrow: true }),
      [/hds-control hds-text-input hds-text-area"/, /<textarea[^>]*class="hds-control__input"/, /rows="4"/, /data-auto-grow="true"/]],
    ['Field', h(H.Field, { label: 'Name', description: 'd', error: 'e' }, h(H.TextInput, { name: 'n' })),
      [/hds-field"/, /<label[^>]*hds-field__label[^>]*>Name</, /<input[^>]*hds-control__input/, /hds-field__description[^>]*>d</]],
    ['Fieldset+Form', h(H.Form, null, h(H.Fieldset, { legend: 'L', disabled: true }, h(H.Field, { label: 'A' }, h(H.TextInput)))),
      [/<form[^>]*hds-form/, /<fieldset[^>]*hds-fieldset/, /hds-fieldset__legend[^>]*>L</, /data-disabled/]],
    ['Checkbox label', h(H.Checkbox, { name: 't' }, 'Accept'), [/<label class="hds-choice"><span[^>]*hds-checkbox/, />Accept<\/label>/]],
    ['Switch label', h(H.Switch, null, 'Sync'), [/<label class="hds-choice">/, />Sync<\/label>/]],
    ['Checkbox', h(H.Checkbox.Group, { defaultValue: ['a'] }, h(H.Checkbox, { value: 'a' })),
      [/hds-checkbox-group/, /data-orientation="vertical"/, /hds-checkbox"/, /data-checked/, />check_box</, />indeterminate_check_box</, />check_box_outline_blank</]],
    ['Radio', h(H.Radio.Group, { defaultValue: 'a', orientation: 'horizontal' }, h(H.Radio, { value: 'a' })),
      [/hds-radio-group/, /data-orientation="horizontal"/, /hds-radio"/, /data-checked/, />radio_button_checked</, />radio_button_unchecked</]],
    ['NumberInput', h(H.NumberInput, { defaultValue: 1, steppers: true, start: 's', end: 'e' }),
      [/class="hds-control hds-text-input"/, /data-steppers/, /hds-number-input"/, /<input[^>]*class="hds-control__input"/, /aria-label="Decrease"/, /aria-label="Increase"/, /hds-text-input__start/, /hds-text-input__end/]],
    ['Select', h(H.Select, { placeholder: 'Pick', name: 'f', 'data-density': 'compact' }, h(H.OptionGroup, { label: 'Fruit' }, h(H.Option, { value: 'a' }, 'Apple')), false, h(H.Option, { value: 'b', disabled: true }, 'Beet')),
      [/<button[^>]*data-density="compact"[^>]*hds-control hds-select__trigger/, /hds-select__value[^>]*>Pick</, /hds-select__icon/]],
    ['Select picked', h(H.Select, { defaultValue: 'b' }, h(H.Option, { value: 'a' }, 'Apple'), h(H.Option, { value: 'b' }, 'Beet')), [/hds-select__value[^>]*>Beet</, /type="hidden"|<input/]],
    ['Combobox', h(H.Combobox.Root, { items: ['a'] }, h(H.Combobox.InputGroup, null, h(H.Combobox.Input), h(H.Combobox.Trigger))), [/hds-control"/, /hds-control__input/]],
    ['Autocomplete', h(H.Autocomplete.Root, { items: ['a'] }, h(H.Autocomplete.InputGroup, null, h(H.Autocomplete.Input))), [/hds-control"/]],
    ['Switch', h(H.Switch, { defaultChecked: true }), [/hds-switch"/, /data-checked/, /hds-switch__on/]],
    ['Tabs', h(H.Tabs, { 'aria-label': 'T' }, h(H.Tab, { value: 'a', label: 'A', disabled: true }, 'PA'), false, h(H.Tab, { value: 'b', label: 'B' }, 'PB')),
      [/hds-tabs"/, /role="tablist"[^>]*aria-label="T"|aria-label="T"[^>]*role="tablist"/, /hds-action hds-tabs__tab/, /data-variant="tertiary"/, /aria-selected="true"[^>]*>B</, /hds-tabs__panel/, /PA/]],
    ['Toggle', h(H.ToggleGroup, { defaultValue: ['x'] }, h(H.Toggle, { value: 'x' }, 'B')), [/hds-toggle-group"/, /hds-button hds-action hds-toggle"/]],
    ['Toolbar', h(H.Toolbar.Root, null, h(H.Toolbar.Button, null, 'x'), h(H.Toolbar.Separator)), [/hds-button hds-action/, /hds-separator/]],
    ['Menu', h(H.Menubar, null, h(H.Menu.Root, null, h(H.Menu.Trigger, { 'data-priority': 'tertiary' }, 'File'))), [/hds-menubar/, /hds-button hds-action/, /data-priority="tertiary"/]],
    ['ContextMenu', h(H.ContextMenu.Root, null, h(H.ContextMenu.Trigger, null, 'area')), [/area/]],
    ['NavigationMenu', h(H.NavigationMenu.Root, null, h(H.NavigationMenu.List, null, h(H.NavigationMenu.Item, null, h(H.NavigationMenu.Link, { href: '/', active: true }, 'Home')))),
      [/hds-nav"/, /hds-nav__list/, /hds-nav__link/, /data-active/]],
    ['Card', h(H.Card, { elevation: 'floating', padding: { base: '300', md: '600' } }, 'c'), [/<div[^>]*hds-surface hds-card/, /data-elevation="floating"/, /data-padding="300"/, /--_padding-md:var\(--hds-sem-measure-space-600\)/]],
    ['Card render', h(H.Card, { render: h('article') }, 'c'), [/<article[^>]*hds-card/]],
    ['Dialog', h(H.Dialog, { open: false, onOpenChange: () => {}, title: 'T' }, 'Body'), [/^$/]],
    ['Popover', h(H.Popover, { title: 'T', content: 'C' }, h(H.Button, null, 'Open')), [/<button[^>]*hds-button hds-action[^>]*>Open/]],
    ['Tooltip', h(H.Tooltip, { content: 'Save' }, h(H.Button, { 'aria-label': 'Save' }, 'S')), [/<button[^>]*aria-label="Save"/]],
    ['PreviewCard', h(H.PreviewCard, { content: 'C' }, h('a', { href: '/x' }, 'Ana')), [/<a[^>]*href="\/x"[^>]*>Ana/, /hds-link/]],
    ['Accordion', h(H.Accordion.Root, null, h(H.Accordion.Item, null, h(H.Accordion.Header, null, h(H.Accordion.Trigger, null, 'Q')), h(H.Accordion.Panel, null, 'A'))),
      [/hds-accordion"/, /hds-accordion__item/, /hds-action hds-accordion__trigger/]],
    ['Alert', h(H.Alert, { sentiment: 'danger', heading: 'Oops' }, 'Body'), [/hds-feedback hds-alert/, /data-sentiment="danger"/, /hds-feedback__heading[^>]*>Oops/]],
    ['ToastProvider', h(H.ToastProvider, null, h('main', null, 'app')), [/<main>app<\/main>/]],
    ['Slider', h(H.Slider.Root, { defaultValue: [20, 80] }, h(H.Slider.Control)), [/hds-slider"/, /hds-slider__thumb/, /data-index="1"/]],
    ['Meter',h(H.Meter.Root, { value: 50, tone: 'success' }, h(H.Meter.Track, null, h(H.Meter.Indicator))), [/hds-meter"/, /data-tone="success"/, /hds-meter__indicator/]],
    ['Avatar', h(H.Avatar.Root, { size: 'lg' }, h(H.Avatar.Fallback, null, 'RL')), [/hds-avatar"/, /data-size="lg"/, /hds-avatar__fallback/, />RL</]],
    ['Progress', h(H.Progress.Root, { value: null }, h(H.Progress.Track, null, h(H.Progress.Indicator))), [/hds-meter hds-progress/, /data-indeterminate/, /role="progressbar"/]],
    ['Text', h(H.Text, { variant: 'headline', render: h('h3') }, 'T'), [/<h3[^>]*hds-text/, /data-variant="headline"/]],
    ['Text axes', h(H.Text, { size: 'lg', tone: 'danger', maxLines: 2 }, 'T'), [/<p[^>]*data-size="lg"/, /data-tone="danger"/, /data-max-lines="2"/, /--_max-lines:\s*2/]],
    ['Text default tag', h(H.Text, { variant: 'caption' }, 'T'), [/<small[^>]*hds-text/]],
    ['Icon', h(H.Icon, { tone: 'accent', label: 'Star' }, h('svg')), [/hds-icon/, /role="img"/, /aria-label="Star"/, /data-tone="accent"/]],
    ['Separator', h(H.Separator, { tone: 'strong', orientation: 'vertical' }), [/hds-separator/, /role="separator"/, /data-tone="strong"/, /aria-orientation="vertical"/]],
    ['Table loading', h(H.Table, { loading: true, rows: [], columns: [{ key: 'n', header: 'N' }] }), [/aria-busy="true"/, /hds-shimmer" role="status"/]],
    ['Table', h(H.Table, { striped: true, selectable: true, rows: [{ id: 'a', n: 2 }, { id: 'b', n: 1 }], columns: [{ key: 'n', header: 'N', sortable: true, tabular: true }], defaultSort: { key: 'n', direction: 'ascending' } }),
      [/<table[^>]*hds-table/, /data-striped/, /aria-sort="ascending"/, /data-tabular[^>]*>1<[\s\S]*>2</, /aria-label="Select all rows"/]],
  ];
  for (const [name, el, patterns] of cases) {
    const out = html(el);
    for (const p of patterns) assert.match(out, p, `${name}: ${out}`);
  }
});

test('LinkButton: an <a> with button styling', () => {
  assert.match(html(h(hds.LinkButton, { href: '/x' }, 'Go')), /<a[^>]*class="hds-button hds-action"[^>]*href="\/x"|<a[^>]*href="\/x"[^>]*class="hds-button hds-action"/);
});
