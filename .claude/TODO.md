# TODO

Running list of planned work. Add an item when the user asks for new work. Check an item off when its work is done.

## Specs

- [x] Rewrite the vision spec (`.claude/specs/design-system-vision-spec.md`) for drivers-only customization, the driver interface, and the component process.
- [x] Update the vision spec driver list (section 6) after the driver rework.

## Tokens and theming

- [x] Rework the drivers.
- [x] Rework the token system.
  - [x] Change the token spec to the eight element categories (Action, Field, Surface, Content, Graphic, Feedback, Focus, Overlay). See `.claude/decisions.md`.
  - [x] Add a data-visualization palette (token family for charts). None exists; `.pi/research/current-token-structures.md` lists it as a gap.
- [x] Simplify the semantic tokens.
- [x] Rewrite `src/tokens/` to the new token spec (`token-system-spec.md`), including `checkTokenName()` for the new grammar.
- [x] Flatten client customization to drivers only.
  - [x] Remove the mapping-level override from `src/tokens/theme.ts` and its test in `src/tokens/tokens.test.ts`.
  - [x] Add palette color pick drivers, so a client picks the exact palette color for each use.
- [x] After the token rework, update `docs/component-conventions.md` and `docs/rules.md` to match.
- [x] Build the tokens as Figma variables in the Handy DS file (`ZC2dMDma0HioGL8CXxzq9W`).
- [x] Rename the typography role `heading` to `headline` (token spec 7.7, `src/tokens/`, Text, tests). The font family pick `typography.family.heading` keeps its name. Decided in `docs/api-conventions.md`.
- [x] Change the typography tokens to 35 (Text spec interview, 2026-10-12): per role `typography/{role}/{family|weight|leading|tracking}`, per role and step `typography/{role}/size/{sm|md|lg}`. Update token spec 7.7 (record the "property last" exception), `src/tokens/`, the driver interface, and the Figma variables and text styles. Do before the Text code.
- [x] Add `measure/size` steps `200` and `300` (8, 12px) for the Meter track height (Meter spec interview, 2026-10-12). Update token spec 7.5, API conventions 5.2, `src/tokens/`, and the Figma variables. Do before the Meter code.
- [ ] Dimension grid plan (`docs/proposals/2026-11-23-dimension-grid-plan.md`, approved 2026-11-24).
  - [x] Token code: rem units, width group, named density with `[data-density]` rules, `measure/control`, line heights on the 4px grid, breakpoints in em.
  - [x] Remove `size` from 12 controls; Icon and Avatar take `sm | md | lg`; inner controls use `data-density="compact"`.
  - [x] Docs pages, API docs, API conventions, rules, token spec, theme tool spec, component spec update notes.
  - [ ] Figma: density as a variable mode, `measure/control` and leading variables, remove the `size` variant from the 12 control components, Icon and Avatar `sm | md | lg`.
  - [ ] Hit area of 24px for controls whose box is smaller (Checkbox, Radio, Switch at compact).
- [ ] Add a contrast check for Feedback `fg` on page surfaces (`surface/base`, `surface/raised`, both modes). Text `tone` uses Feedback `fg` as text color.
- [ ] Decide the order of the token rework and the component re-interviews. Each interview records a token mapping, so a later token change can force parts of every interview to run again.

## Driver interface

- [x] Build out the driver interface: the UI where a user sets each driver.
  - [x] Custom input controls per driver type, e.g. swatch selectors for color drivers.
  - [x] Answer the open questions in `.claude/specs/theme-customization-spec.md` (section 9): location, saving and loading, navigation, preview content, and others.

## Figma Make kit

- [ ] Prepare the Figma Make kit (asked 2026-12-07). First consumer: Report Center. Keep the kit general.
  - [x] Audit: components in code and Figma, token shipping, package against the Make requirements, pattern gaps. Reported in chat 2026-12-07.
  - [x] Make the package ready; test the built package in a fresh Vite React app outside the repo (2026-12-07: added `fonts.css`).
  - [x] Write `make-kit/guidelines/` (components from `docs/api` by `scripts/make-kit.js`).
  - [x] Published `handy-ds@1.0.0` to public npm (2026-12-07, `UNLICENSED`, old Tabs API). No Tailwind, ever.
  - [ ] Wrong text in the 1.0.0 package (the user chose to publish as is): Toast API in `docs/rules.md`, old `density` value in `README.md`, Carousel API docs with no code.
  - [x] Hand-off: `make-kit/HANDOFF.md`.
  - [ ] The user assembles and tests the kit in Figma Make.
  - [x] `make-kit/AGENTS.md`: replaces the Make project instructions that require Tailwind (2026-12-07).
  - [x] Auto-publish: `.github/workflows/publish.yml` publishes on a push to `main` with a new version (2026-12-07).
  - [x] Trusted publisher works: the workflow published 1.1.0 (2026-12-07).

## Components

- [x] Add property rules to the `hds-component-figma` skill (2026-12-06): content areas are empty slots, no sample data in components, `INSTANCE_SWAP` is rare. Order of choice: variant, slot, text, boolean, instance swap.
- [x] Change the existing Figma components to the new property rules in `hds-component-figma`: content areas become empty slots, sample data leaves the main components, every property links to a layer. Card already has a slot; check it against the rules too. Done 2026-12-06 (4 Sonnet subagents, checked by script: all slots empty, no unlinked property).
- [ ] Decide the content variants that the slot rules forbid. A fix deletes variants and breaks component keys: Avatar `content`, `value` (empty/filled) on Email/Phone/Search/Url/TextArea, NumberInput `steppers`, OtpInput `groups`, Carousel `autoplay`.

- [ ] Run the component process for every component, to confirm each API. Per-component list: `.claude/component-interview-todo.md`.
- [x] Toggle re-interview (2026-10-12): spec reviewed. `ToggleGroup` is the group in a filled track, `Toggle` is the child (Base UI names, restored 2026-10-14); no standalone button, no text prop. Code, docs, and Figma done (2026-10-14). Contrast gap decided (2026-10-14): a pressed button takes `variant`, an idle button takes the next weaker variant, `variant` is `primary | secondary` only. The group is as tall as a Button of the same `size`; the Toggles fill the inside (2026-10-14).
- [ ] Measure the contrast of a pressed `secondary` (outlined) Toggle against `surface/sunken`. The contrast checker has no sunken pair: add one for `surface/sunken` (both modes) and report any failure.
- [x] Switch re-interview (2026-10-14): spec reviewed. `Switch` is one component with one icon per state (`toggle_off`, `toggle_on`), `size` of `500 | 600 | 800`, Field tokens like Checkbox, no group. `Switch.Root` and `Switch.Thumb` are removed. Code and docs done (2026-10-14). Figma built (2026-10-14).
- [x] Slider (2026-10-15): spec, code, docs, and Figma done. `Slider.Root`, `Label`, `Value`, `Control`; `size` of `200 | 300 | 400` is the track height; range and vertical are exposed. The user has not reviewed the spec yet (the token mapping is Claude's call). Figma page `Slider` (60 variants: value, size, state, orientation).
- [ ] Add a contrast pair for `surface/sunken` (both modes) to the contrast checker. Slider and Toggle both depend on it (see the Toggle item).
- [x] The e2e page test passed for a page that the dev server did not serve: `e2e/pages.spec.ts` now checks that the page shows its own `h1` (2026-12-07).
- [ ] After every component is done (the list in `.claude/component-interview-todo.md` is fully checked), run several quality passes over all components.
  - [ ] Define the passes with the user first. Candidates: API consistency against `docs/api-conventions.md`, token mapping and contrast, accessibility, docs and Figma against code, and visual consistency across components.
  - [ ] Keep a record of every difference in decisions: where two components decided the same question in different ways, what each chose, why, and what the pass changed. Write it to `.claude/decisions.md` (the file for judgment calls) or a new file the user picks.
  - [ ] After each pass, update the specs, the API docs, the docs pages, and the Figma pages that the pass changed.
- [ ] Text and number inputs (scope set 2026-10-15): split components by the value type they hold. Select-type controls are out of scope for now. Revised 2026-10-15: each string type is its own component that wraps the Base UI `Input`. Interview guide: `docs/component-specs/input/interview-guide-2026-10-15.md`.
  - [x] `TextInput` (renamed from `Input`; plain text, no `type` prop, `start` and `end` slot props). Spec, code, Figma, and docs built 2026-10-15. `control.css` now uses size steps, so `Field.Control`, `NumberField.Group`, Select, Combobox, and `Toolbar.Input` changed with it.
  - [x] `EmailInput` (mail icon, email keyboard, dot-in-domain `pattern`; no typo hint in v1). Spec, code, Figma, and docs built 2026-10-19.
  - [x] `PhoneInput` (phone icon, `country` mask, raw digits as the value; `US` only in v1). Spec, code, Figma, docs, and e2e built 2026-10-19.
  - [x] `PasswordInput` (show/hide button). Spec, code, Figma, docs, and e2e built 2026-10-19. Added the internal `Input` base (`src/components/Input.tsx`) that `TextInput` and the typed inputs derive from.
  - [x] `SearchInput` (clear button, `Escape` clears). Spec, code, Figma, docs, and e2e built 2026-10-19.
  - [x] `UrlInput` (include now; `http` and `https` only; adds `https://` on blur). Spec, code, Figma, docs, and e2e built 2026-10-19. The user reviewed the decisions.
  - [x] `TextArea` (was `Textarea`; the `Input` base with `render={<textarea />}`; `rows`, `autoGrow`, `maxRows`; no slots in v1). Spec, code, Figma, docs, and e2e built 2026-10-20.
- [x] NumberInput (renamed from `NumberField`; done 2026-10-21: spec, code, Figma page `NumberInput`, docs, and e2e). Single component with `size`, `steppers` (off by default), `start`, `end`, `format`, `allowOutOfRange`. The user has not read the written spec yet. The old `number-field` e2e page failure is fixed.
- [x] OtpInput (done 2026-10-21: spec, code, Figma page `OtpInput`, docs, and e2e; folder `otp-field/`). Single component, `groups` (replaces `length`, default `[6]`), `size`, `validationType`, `mask`. The user has not read the written spec yet.
- [x] Overlay specs (started 2026-10-26, done 2026-10-28): run the spec interview for each Tier 4 component in `.claude/component-interview-todo.md`: popover, tooltip, preview-card, dialog, alert-dialog, drawer, toast. Tier 3 (field, fieldset, form) is not done yet. Done: popover, tooltip (2026-10-26), preview-card (2026-10-27), dialog, alert-dialog, drawer, toast (2026-10-28). Decided 2026-10-28 (Dialog interview): an overlay is one component with `title` (and `description` where kept) props; modal overlays open only through `open` / `onOpenChange`, no `trigger` prop (`docs/api-conventions.md` section 1). Popover, tooltip, and preview-card specs and API docs redone to this shape (2026-10-28): each wraps its control (`children`) and takes `content`. Portal context decided 2026-11-23 (user confirmed): an ancestor's `data-context`, `data-mode`, `data-section` does not reach a portaled popup, and it should not. Overlays use the page colors and mode.
- [x] Overlay docs pages (done 2026-10-28): `docs/components/` pages for popover, tooltip, preview-card, dialog, alert-dialog, drawer, toast, with a live example per prop value, and `e2e/toast.spec.ts` (the action closes the toast).
- [x] Overlay follow-ups (2026-10-28): `e2e/overlays.spec.ts` opens every overlay demo and fails on any error (the page test checks closed overlays only); fixed the `examples/wordpress` `Progress.Root` `className` type error; `docs/api/checkbox.md` group example uses a plain `<label>` (no `Field.Label` outside `Field.Root`). Toast icon contrast is checked in the default context only, because a toast never sits in a brand context (portal plus `data-mode="dark"`); add brand pairs if Toast ever renders inside a section.
- [ ] Overlay X button in Figma is a local frame, because the Figma Button has no icon-only form; code uses a Button. Decided 2026-11-23: the Button content is one slot, so a builder can put any content in it, for example only an icon. Make the Figma Button content a slot, then replace the local X frame with a Button instance.
- [x] Forms (2026-11-30 to 2026-12-02): Field, Fieldset, Form. Spec, code, docs, and Figma done.
  - [x] Field spec and API doc (2026-11-30): one component with `label`, `description`, `error`, `invalid`, `validate`, `children`. Next: code, Figma, docs.
  - [x] Checkbox, Switch, and Radio take their label as `children` (code done 2026-12-02; docs and Figma in the items below).
  - [x] Fieldset spec and API doc (2026-12-02): one component with `legend`, `disabled`, `children`. Next: code, Figma, docs.
  - [x] Radio group legend (decided 2026-12-02, user: "use common methods"): a `Fieldset` with `legend` around the `Radio.Group`, the HTML fieldset and legend method. Checkbox groups use the same method. No `legend` prop on the groups.
  - [x] Form spec and API doc (2026-12-02): `onFormSubmit`, `errors`, `validationMode`, `children`. Server errors match the input `name`. Next: code, Figma, docs.
  - [x] Code for Field, Fieldset, and Form (2026-12-02). Checkbox, Switch, and Radio take their label as `children` (shared `choice.css`). All docs pages, the showcase, the theme preview, and the PWA example use the new shapes. `npm test`, `npm run build`, and `npm run test:e2e` pass.
  - [x] Docs pages (2026-12-02): `field.mdx` rewritten, new `fieldset.mdx` and `form.mdx`, page prose fixed.
  - [x] API docs, `docs/rules.md`, `docs/components.md`, and `docs/api-conventions.md` use the new Field and the `children` labels (2026-12-02).
  - [x] Deleted `docs/components.md` (2026-12-02): a stale copy of the API docs. `docs/rules.md` now points agents to `docs/api/index.md`.
  - [x] Figma (2026-12-02): pages `Field` (3 states, examples frame) and `Fieldset` (2 states); Checkbox, Switch, and Radio have `label` (boolean) and `text` properties.
- [x] Tabs spec and API doc (2026-12-07): flat `Tabs` and `Tab`. Token mapping is Claude's call.
- [x] Tabs code and `e2e/tabs.spec.ts` (2026-12-07). The docs page uses the new API, and the `activationMode` prop (it did not exist) is gone.
- [x] Tabs Figma (2026-12-07): page `Tabs`, sets `Tab` (18 variants) and `Tabs` (2). Tab height reads `measure/size/1000` until the `measure/control` variables exist (Dimension grid plan, Figma item).
- [x] Tabs docs step (2026-12-07).
- [ ] Table re-interview (asked 2026-12-07): spec, code, Figma, and docs. Interview guide: `docs/component-specs/table/interview-guide-2026-12-07.md`. Spec and code done 2026-12-07; Figma and the docs step remain.
- [x] Loading shimmer (asked 2026-12-07): shared `shimmer.css`, used by `Table` `loading`; rule for shimmer or spinner in `docs/component-conventions.md`.
- [ ] `Pagination` component (asked 2026-12-07): a page control apart from `Table`. Needs a spec interview.
- [ ] Create a date and time component set (future, not part of the input work): `Calendar`, `DatePicker` (with `range`), later `TimeField`. Values are ISO strings (`"2026-10-15"`), range is `{ start, end }`. Needs a spec interview and maybe new semantic tokens (today, in-range, range start and end, outside month). Base UI has no calendar.
- [x] Carousel (spec reviewed 2026-10-29: `docs/component-specs/carousel/spec.md`, API doc `docs/api/carousel.md`; code, docs page, and e2e done 2026-12-05). One `effect` prop (`slide`, `peek`, `stack`, `fade`), `Carousel.Slide` part, autoplay with `interval` and `duration` in milliseconds. Figma page `Carousel` done 2026-12-05 (8 variants: effect, autoplay; the arrow buttons are a local `Carousel button` set, because the Figma Button has no icon-only form). Demo: https://claude.ai/artifact/ApjtMyC3tvcMBWp7LXE1aV
- [ ] Section `media` slideshow (decided 2026-10-29, from the Carousel interview): images that crossfade behind a band, with no arrows or dots. Reuse the Carousel `fade` code. Needs a spec decision.
- [ ] Section background motion needs a pause control (WCAG 2.2.2): the `media` video has none today, and a background slideshow would have the same gap.
- [x] Create layout components (done 2026-10-20: specs, code, docs pages; follow-ups below). Layout components are non-visual and place other components. Two sets:
  - [x] Atomic set (specs reviewed, code and docs built 2026-10-20) (small APIs, adaptive by default, no responsive props): `Stack` (column, token `gap`), `Inline` (wrapping row), `Tiles` (auto-fit equal-size items, `gap` and `minTileWidth`; name not final).
  - [x] Native set (specs reviewed, code and docs built 2026-10-20) (full CSS vocabulary, safe defaults): `Flex` (wrap on by default), `Grid` (auto-fit when `cols` is absent), `Grid.Item` (`colSpan`, `rowSpan`, `colStart`, `rowStart`, `align`, `justify`).
  - [x] Extend `docs/api-conventions.md` sections 4 and 5.3 (done 2026-10-20): layout props (`Grid` `cols`, all `Grid.Item` props, `Flex` `direction`) accept responsive values, not only measure props.
  - [x] The responsive object type already exists in `docs/api-conventions.md` (section on measure props: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, build-time values). Check that native `Grid` `cols` and `Grid.Item` `colSpan` (plain numbers, not measure steps) fit it, and extend it if they do not.
  - [x] Add a rule to `docs/rules.md`: use an atomic component first, use a native component when no atomic component fits (done 2026-10-20).
  - [ ] Open: should a `Show`/`Hide` component exist for size-based visibility?
  - [ ] Dropped: `Split` (native `Flex` covers it), `Center`.
- [x] Create page-building components (done 2026-10-20, with Figma; specs reviewed 2026-10-20 in `docs/component-specs/section/`, `header/`, `footer/`, and `aside/`, API docs in `docs/api/`). Decided: `Section` is a full-width band with a background, padding, and a centered inner column with a maximum width (`width` prop). There is no standalone `Container` or `ContentBlock`; add one only if content outside a band needs it. `Nav` has no component (the Navigation Menu root can render `nav`). `Aside` is separate (a narrow column, not a band).
  - [x] Decided 2026-10-20: separate `Section`, `Header`, and `Footer` components. Each renders its native element (`<section>`, `<header>`, `<footer>`) with no `as` prop, and shares the band props and implementation. `Section` needs an accessible name to be a landmark: decide whether it takes a `label` prop.
  - [ ] Open: which backgrounds are in scope (surface pick, gradient, image, video with a scrim, `prefers-reduced-motion` and poster for video).
  - [x] Decided 2026-10-20: `Aside` renders `<aside>` and is a styled column for side navs, outlines, sources, and related links. Props: `width` (token step), `sticky`, a surface pick, `label`; it scrolls inside the column. A side nav keeps a `<nav>` element inside the `<aside>`. `Aside` does not place itself (native `Grid` does) and does not collapse into a drawer.
  - [ ] Decisions are logged in `.claude/decisions.md` ("Layout and page-building components"). New tokens needed before the `Section` code: `measure/width/content` and `measure/width/content-narrow` (drivers, see the large-width item below), and `color/overlay/media/{dark|light}/{subtle|medium|strong}` (built 2026-10-20, with the contrast check and the Figma variables). Update token spec 7.x, API conventions, `src/tokens/`, the contrast checker, and the Figma variables.
  - [x] Decided 2026-10-20: `Section` has a `background` slot prop (a `ReactNode`, for a custom canvas or WebGL layer).
  - [x] Add the `surface` axis (`sunken`, `base`, `raised`, `primary`, `secondary`) to `docs/api-conventions.md` section 6 (decided 2026-10-20).
  - [x] Resolve the conflict (done 2026-10-20, as an exception in section 1): `docs/api-conventions.md` section 1 allows only the slot props `start` and `end`, and bans `background` as a style prop. Amend the rule or rename the prop.
  - [x] Add the large-width tokens. Done 2026-10-20: code, tests, token spec, theme spec, theme builder, API conventions, and the Figma variables (Primitive 85 to 91, Semantic 65 to 71) (decided 2026-10-20; `measure/size` stops at 128px). Drivers `layout.contentWidth` (1152px) and `layout.contentWidthNarrow` (768px) with a new primitive type and semantic tokens `measure/width/content` and `measure/width/content-narrow`. A scale `measure/width/{step}` (`"6400"`, `"8000"`, `"9600"`, `"12800"`) for `Tiles` `minTileWidth`, `Grid` `minColWidth`, and `Aside` `width`. Update `src/tokens/`, the token spec, the theme customization spec and builder, API conventions 5.2, and the Figma variables.
  - [ ] Open: a later app shell component (header, sidebar, main, collapse on a narrow space). Not part of this set.
- [ ] Layout and page-building follow-ups (from the agent builds, 2026-10-20):
  - [ ] `Section` `contentWidth` builds its token name inline because `widthValue` in `src/components/responsive.ts` accepts only the width steps. Add a `pageWidthValue` helper.
  - [ ] `Section` gradient directions `to-start` and `to-end` use the physical left and right. Flip them for right-to-left text.
  - [ ] `Section` video on a data-saver connection shows only the poster (never plays). Confirm this is the intended reading of "not loaded".
  - [ ] `Flex.Item` `basis` takes only the four `measure/width` steps and the keywords; a small basis (an icon width) is not possible. Decide whether to add `measure/size` steps.
  - [ ] Add the `Show`/`Hide` decision, the sticky `Aside` under a sticky `Header`, and the 100vh layout question to the page template work (specs list them as open).
  - [ ] Add a screenshot or visual check of the responsive behavior (`Grid` `cols` per breakpoint, `Tiles` auto-fit) in a real browser; the page tests only prove the pages render.
- [ ] Decide each item in `docs/proposals/2026-11-06-marketing-site-parts.md` (13 marketing parts from the OKC Renovations site, plus the Button wrap defect): component, template, driver, or no. The user decides.
- [ ] Add a charting library. Needs the data-visualization palette (Tokens and theming).
- [x] Entrance animations (done 2026-10-28: spec, motion tokens, code, docs page, e2e; Figma skipped). No animation library: CSS keyframes and `IntersectionObserver`. Motion (the library) is the upgrade path for gesture, spring, or layout animations. Spec: `docs/component-specs/animate/spec.md`.
  - [x] `Animate` (`effect`: `fade`, `fade-up`, `scale`; `trigger`: `view`, `mount`; `stagger`). `display: contents`, so it goes inside a layout component.
  - [x] `motion` token type (token spec 4.7 and 7.9): roles `enter`, `control`, `container`, plus `enter/stagger`; driver `motion.duration` (0 = no motion); every duration is `0ms` under `prefers-reduced-motion`. Theme builder step 9. No Figma variables (decided 2026-10-28). Component transitions now read `motion/control/*` or `motion/container/*`; the Navigation Menu resize changed from 200ms to 300ms and the Toast from 200ms to 300ms.
  - [x] `docs/rules.md`: the motion rule and the `motion.duration` driver.
  - [ ] Open: a `trigger="idle"` (after the page loads), and a scroll-linked component (parallax, progress). Build only when a page needs one.

- [x] Make the root `dev` script pass its flags to Vite (`cd docs-site && npm run dev --`), so the Playwright `webServer` command `--port 5173 --strictPort` takes effect (done 2026-10-21).
- [x] Install Playwright and add it to the component process (`e2e/`, `npm run test:e2e`, code and docs skills, component conventions).
- [ ] Fix the three doc pages that fail `e2e/pages.spec.ts`: `avatar` (404 for a resource), `combobox` (a function as a React child, and `Combobox.Label` used with `Combobox.Input`), `number-field` (an input with both `value` and `defaultValue`).
- [x] Card re-interview (done 2026-11-23): spec `docs/component-specs/card/spec.md`, API doc `docs/api/card.md`, new token `color/surface/hover/border` in the token spec.
- [x] Card code, docs, and Figma (done 2026-11-23; Figma page `Card`, 36 variants, new variable `color/surface/hover/border`) from the 2026-11-23 spec: named `elevation`, responsive `padding`, hover border for link and button cards, the new token in `names.ts` and `picks.ts`, update `<Card elevation={n}>` uses.

## Docs

- [ ] Decide the `render` rule with the user, then check every component against it. Proposed rule: a component exposes `render` only when its element varies by context, not by role. Likely keep: Text, Card, Avatar image, router-link parts (Menu item, Navigation Menu link, Tabs tab). Likely omit: Button, Checkbox, Radio, Separator, Meter, Progress. Update `docs/api-conventions.md` section 1 (the escape-hatch rule) and each spec and component that differs.
- [x] Rewrite the no-raw-numbers rule (done and accepted by the user 2026-10-20, `docs/api-conventions.md` section 4). Original task: rewrite the no-raw-numbers rule in `docs/api-conventions.md` section 4 with the user: say where numbers are allowed (counts such as Text `maxLines`) and where they are forbidden. Also list `Section` `height` and `minHeight` (CSS length strings, decided 2026-10-20) and the numeric `Grid` `cols` and `Grid.Item` `colSpan`, `rowSpan`, `colStart`, and `rowStart`.
- [x] Write the component API conventions: what is and is not an API member, member categories, member names, value types, and value names. Size and space props take measure token steps (`"400"`, `"500"`, ...) plus other values.
- [ ] Build a proper MDX template for component docs (`docs/templates/component.mdx`). Not started. Open points: show one props table for the whole API instead of a separate "Base UI API" section (link to Base UI for pass-through behavior), and update the `hds-component-docs` skill and the existing `docs/components/*.mdx` pages to match.

## Categories

- [x] Group components by builder purpose (2026-10-20): Actions, Form controls, Form structure, Navigation, Overlays, Feedback, Content, Layout, Page building. Applied to `src/index.ts` headings, a `category` field in each `docs/components/*.mdx` front matter, and the docs sidebar.
- [ ] Add `category` to the front matter template and the `hds-component-docs` skill so new components get one.

## Compositions

- [x] Add a composition section to the library (asked 2026-12-07). Compositions are patterns made from components, for example status tiles. Docs site pages plus Make kit files from one source.
- [x] Tables composition: add a live example and use the new `Table` API (2026-12-08). The Make kit file is not regenerated yet.

## Theme builder

- [x] Merge the Role map step into Brand colors (done 2026-12-08): show each role choice as a whole ramp, remove the locked rows, update the theme customization spec.
- [x] Theme builder: show the Action color picks as a table, one column per button type (done 2026-12-08).
- [x] Theme builder: show every color picker in a popover (done 2026-12-08).
- [x] Theme builder: Action tables per button type with state columns, from Figma node 213:715 (done 2026-12-08).

- [ ] Select: re-interview done 2026-12-11 (spec reviewed). Figma built 2026-12-12 (page "Select"). Code built 2026-12-12. Next: docs (select.mdx still uses the old API and fails `npm test`). Guide: `docs/component-specs/select/interview-guide-2026-12-08.md`.
- [ ] Examine: a root state override (for example the Primary hover background) also applies in `on-primary` and can cause contrast failures there (found 2026-12-08).
- [x] Theme builder: each Action cell maps its own semantic token, with a reset button on each override (done 2026-12-08).
- [x] Theme builder: show every Color application category as a token table (done 2026-12-08).
- [x] Theme builder: all Color application tables share one grid (96px property column, 72px state columns) and each has a centered example frame, from Figma node 216:3891 (done 2026-12-09).
- [x] Theme builder: shadow softness slider on the Elevation step, driver `shadow.softness` (done 2026-12-09).
- [x] Hard shadows: layer y offsets close on the umbra y as softness goes to 0 (done 2026-12-09).
- [x] Theme builder: mode switch selects the layer that Color application edits, and the tool frame follows the mode (done 2026-12-09).
- [x] Brand colors: mode switch above the sliders, each mode has its own sliders, from Figma node 219:6301 (done 2026-12-09).
- [x] Brand colors: narrow first column in the palette grid, details in a tooltip (done 2026-12-09).
- [x] Brand colors: lightness range, curve, and curve strength per mode replace the contrast sliders (done 2026-12-09).
- [x] Color application: an action background cell fails only against surfaces; the content cell shows the pair failure (done 2026-12-09).
- [x] Audit all component docs against source with pi sessions (done 2026-12-14). Fixes not started.
- [x] Fix the component doc defects from the 2026-12-14 audit (pi sessions, done 2026-12-14).
