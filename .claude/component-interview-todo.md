# Component Spec Interview — Full Re-Run

Full Phase 1 interview (`hds-component-spec-interview`) for every component, in
earnest. The earlier pass was a dry run to validate the process; every spec gets
a fresh interview, guide, internal spec, and API doc. Ordered most atomic →
least: build foundations before composites.

Per component:
1. Write interview guide → `docs/component-specs/<component>/interview-guide-<date>.md`
2. Interview user per Base UI prop + extension props + token mapping
3. Write internal spec → `docs/component-specs/<component>/spec.md` (status block: `spec: reviewed`, other phases `pending`)
4. Write API doc → `docs/api/<component>.md`
5. Update `docs/api/index.md`

Tags: `[re]` dry-run spec exists, re-interview · `[new]` Base UI component not
yet in the library · `[lib]` library-only, no Base UI primitive · `[plan]`
planned, no Base UI primitive.

## Tier 1 — Display primitives (no interaction)

- [x] icon `[lib]`
- [x] text `[lib]`
- [x] separator `[re]`
- [x] meter `[re]`
- [x] progress `[new]`
- [x] avatar `[new]`

## Tier 2 — Single interactive controls

- [x] button `[re]`
- [x] link-button `[lib]`
- [x] toggle `[re]`
- [x] checkbox `[re]`
- [x] radio `[re]`
- [x] switch `[re]`
- [x] slider `[new]`
- [x] text-input `[new]` (was `input`; folder `docs/component-specs/input/`)
- [x] password-input `[new]`
- [x] search-input `[new]`
- [x] email-input `[new]`
- [x] phone-input `[new]`
- [x] url-input `[new]` (included 2026-10-19; Claude's calls, reviewed by the user)
- [x] text-area `[lib]` (was `textarea`; multi-line text; same frame as text-input; Base UI has no textarea)
- [x] number-field `[re]` (renamed `NumberInput`, 2026-10-21; folder `docs/component-specs/number-field/`)
- [x] otp-field `[new]` (named `OtpInput`, 2026-10-21; spec and API doc written, user not yet read the written spec)
- [ ] time-field `[plan]` (future; a segmented time input; values are ISO times)

## Tier 3 — Form containers

- [x] field `[re]` (2026-11-30; one component: `label`, `description`, `error`, `invalid`, `validate`, `children`)
- [x] fieldset `[new]` (2026-12-02; one component: `legend`, `disabled`, `children`)
- [x] form `[new]` (2026-12-02; `onFormSubmit`, `errors`, `validationMode`, `children`)

## Tier 4 — Overlays & floating

- [x] popover `[re]` (2026-10-26; spec and API doc written)
- [x] tooltip `[new]` (2026-10-26; spec and API doc written)
- [x] preview-card `[new]` (2026-10-27; spec and API doc written)
- [x] dialog `[re]` (2026-10-28; one component, `open` / `onOpenChange` only)
- [x] alert-dialog `[new]` (2026-10-28; props only, draws its own two buttons)
- [x] drawer `[new]` (2026-10-28; Dialog shape plus `side` and `width`)
- [x] toast `[re]` (2026-10-28; `ToastProvider` + `useToast()`)

## Tier 5 — Collections & navigation

- [ ] collapsible `[new]`
- [ ] accordion `[re]`
- [x] card `[lib]` (2026-11-23; named `elevation`, `padding`, hover border for link cards, new token `color/surface/hover/border`)
- [x] tabs `[re]` (2026-12-07; flat `Tabs` and `Tab`, `label` and `children` on `Tab`)
- [ ] scroll-area `[new]`
- [x] table `[lib]` (2026-12-07; data props `rows` and `columns`, sort and selection)
- [ ] pagination `[new]` (asked 2026-12-07; an external control that gives `Table` its rows)
- [ ] navigation-menu `[re]`
- [ ] toolbar `[re]`
- [ ] menu `[re]`
- [ ] context-menu `[new]`
- [ ] menubar `[new]`

## Tier 6 — Advanced composites

- [ ] select `[re]`
- [ ] combobox `[re]`
- [ ] autocomplete `[new]`
- [ ] checkbox-group `[new]`
- [ ] radio-group `[new]`
- [ ] calendar `[plan]` (future; a date grid; needs new semantic tokens: today, in-range, range start and end, outside month; Base UI has no calendar)
- [ ] date-picker `[plan]` (future; input plus popover plus calendar, with `range`; after calendar and popover)
- [x] carousel `[lib]` (2026-10-29; spec and API doc written; one `effect` prop)

## Not in scope

Not components — excluded from the interview process: csp-provider,
direction-provider, floating-ui-react, merge-props, use-render,
unstable-use-media-query, utils, internals.
