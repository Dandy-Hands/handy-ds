# Plan: dimension units, scales, and the line-height grid

- Date: 2026-11-23
- Status: idea only. Do not start work. The user did not approve this plan.
- Tracking: not in `.claude/TODO.md`. The user decides whether to go forward.

## 1. Goal

Make each measure value follow the correct input. Make the height of a container predictable from its tokens.

## 2. Scope

This plan covers these items:

1. The units of the primitive tokens.
2. The division of `dimension` into separate scales.
3. Line heights that fall on the spacing grid.
4. The meaning of the `size` prop on components.
5. Density for one section of a page.

## 3. Current state

| Group | Primitive | Unit | Density changes it | Source |
| --- | --- | --- | --- | --- |
| Type scale | `typography/scale/1-9` | rem | No | `src/tokens/primitives.ts:204` |
| Leading | `typography/leading/*` | unitless | No | `src/tokens/primitives.ts:24` |
| Tracking | `typography/tracking/*` | em | No | `src/tokens/primitives.ts:25` |
| Space and size | `dimension/025-3200` | px (step ÷ 100 × 4px × density) | Yes | `src/tokens/primitives.ts:192` |
| Widths | `dimension/6400-12800` | px | Yes | `src/tokens/primitives.ts:12` |
| Page widths | `width/content`, `width/content-narrow` | px | No | `src/tokens/primitives.ts:193` |

## 4. Problems

1. Type is in rem, but space is in px. If a user sets a large default font size, the text becomes larger but the padding does not.
2. `SPACE` and `SIZE` are different semantic sets. Both use the same `dimension` primitive. No rule gives a minimum hit area for interactive elements.
3. The `WIDTH` steps are in `DIMENSION`, so density changes them. At density 0.85, `width/6400` is 218px, not 256px.
4. Density changes `dimension/025` (1px). At density 0.85, a 1px stroke becomes 0.85px.
5. Leading is unitless. Thus `font-size × leading` usually does not fall on the 4px grid.
6. Control `size` props take token steps. The step gives a length, but it does not give the intended use.

## 5. Proposed changes

### Change 1: one scale for each input

Make a separate scale for each group of values that follows a different input.

| Scale | Measures | Progression | Follows | Does not follow |
| --- | --- | --- | --- | --- |
| Type | Font size | Geometric (ratio) | User font size, ratio driver | Density |
| Space | Padding, gap, margin | Linear on the base grid | Density, user font size | Viewport |
| Size | Control heights, icons, hit targets | Linear on the base grid | Density, user font size | Viewport |
| Layout | Content widths, columns, breakpoints | Small fixed set | User font size | Density |
| Stroke | Borders, dividers, focus rings | 1, 2, 3 px | Nothing | All inputs |

The size scale has no minimum. Small elements such as pips, dots, and indicators can be smaller than 24px. Type and line heights are not in the size scale, so they do not need a size minimum.

The 24px minimum (WCAG 2.5.8, target size, AA) applies to the hit area of an interactive element only. The visible box can be smaller. For example, a carousel pip can show an 8px dot, but its hit area must be 24px or more. The component CSS gives the hit area, for example with padding or a pseudo-element. The minimum is in px because WCAG gives it in CSS px.

Result: this change solves problems 2, 3, and 4.

### Change 2: one unit for each primitive group

Select the unit by the input that the value must follow.

| Unit | Primitives | Reason |
| --- | --- | --- |
| `rem` | Type scale, space, size, line heights, radius steps, layout widths | These values must follow the user's default font size. |
| `px` | Stroke widths, focus ring width and offset, shadow offset and blur, `radius/round` (9999px) | These values are hairlines or decoration. They must stay whole pixels. |
| `em` | Tracking | Tracking is relative to the font size of the element. |
| unitless | Weights, opacity, ratios | These values are not lengths. |
| `em` in media queries | Breakpoints | In a media query, `rem` and `em` both use the browser default size. `em` is the usual convention. |

Density changes space and size only (decision 13: step shift). Density does not change type, layout, or stroke.

Result: this change solves problem 1.

### Change 3: line heights on the spacing grid

Purpose: make container heights predictable. If padding and line height are on the grid, the container height is on the grid. A paragraph of N lines has a height of N × the line height.

Procedure for `buildTheme()`:

1. Emit `typography/{role}/leading/{size}` as a rem length.
2. Calculate the value as `round(font-size × leading ÷ grid) × grid`.
3. Use the space grid as the grid: 4px. Density does not change the grid (decision 13).
4. Round to the nearest grid step.
5. If the result is less than 1.1 × the font size, round up. This prevents clipped text.

Default values at density 1:

| Role and size | Font size | Raw value | Grid value | Effective leading |
| --- | --- | --- | --- | --- |
| body md | 16px | 24px | 24px | 1.5 |
| label md | 16px | 20px | 20px | 1.25 |
| caption md | 12.8px | 19.2px | 20px | 1.56 |
| body lg | 20px | 30px | 32px | 1.6 |
| headline md | 25px | 31.25px | 32px | 1.28 |
| display md | 39.06px | 42.97px | 44px | 1.13 |

Conditions:

1. Space and type must use the same unit (change 2). If they do not, a large user font size breaks the alignment.
2. Leading becomes one token for each size, not one token for each role: `leading/sm|md|lg`.

Result: this change solves problem 5.

### Change 4: token names give values, size props give intent

The user proposed this rule.

1. **Semantic measure tokens.** The name gives the value. `measure/size/400` is 4 × the base unit. At density 1 with a 16px root, this is 16px. Density and the user font size multiply all steps by the same factor. Thus the ratio between steps does not change.
2. **Component `size` prop.** The value gives the intended use, not a length. For example, a small Button and a small TextInput in one form have the same height. An interface can also use mostly small elements.

Effect on `docs/api-conventions.md`:

1. Today, control `size` props take `measure/size` steps (sections 3 and 5.2). For example, Button takes `"800" | "1000" | "1200"`. Tiers (for example, `sm | md | lg`) replace these steps.
2. Text `size` already uses `sm | md | lg`. Section 6 records it as an exception. After this change, it is not an exception.
3. Each tier must give one height for every control.

Cost: the prop value does not show the length. The `data-size` attribute and the docs must show the height.

Update (decision 2): controls do not get a `size` prop. Density (change 5) gives the control size. Part 2 of this change applies only to Text and to graphics (decision 8).

Result: this change solves problem 6.

### Change 5: density for one section

The user proposed this idea. The `data-density` attribute on a section sets the density for all elements in that section. It works like `data-section` for modes and brand contexts.

Requirements:

1. Today, the build calculates density into fixed px values. A section value needs one of these methods:
   - Emit each value as `calc(step × var(--hds-density))`.
   - Emit one token block for each density.
2. This change gives two methods to make elements smaller: section density and the `size` prop. The project rule is one method for each task. Possible division: density makes an area tighter, and `size` makes one element different from its neighbors.

## 6. Secondary methods

1. **Fixed control heights with centered text.** This is not the primary method of alignment. It is permitted where it helps. It gives predictable heights for single-line controls only. It does not give predictable paragraph heights.

## 7. Decisions

### Made (2026-11-23)

| # | Question | Answer |
| --- | --- | --- |
| 3 | How does an interface make small elements its default? | A `data-density` attribute on an HTML element (change 5). More information on future scale is necessary. |
| 4 | Does a tier set type size and padding, or only height? | Revised by decision 14: density sets height and padding. It does not set type size. |
| 5 | What is the size minimum? | 24px (WCAG 2.5.8), on the hit area of interactive elements only. The size scale has no minimum. |
| 8 | Do graphics (Icon, Avatar) use tiers or measure steps? | The same as type. |
| 9 | Do the `width/6400-12800` steps move to a separate primitive group? | Yes, as change 1 gives. |
| 10 | Does the line height snap for all roles? | Yes, all roles. |
| 11 | Which method does change 5 use? | Revised by decision 13: runtime CSS rules that point tokens at other steps. No `calc()`. |
| 2 | Can density replace the `size` prop on controls? | Yes. Controls have no `size` prop. `data-density` on a control or on an area sets the control size. Use a small set of named densities. Select each density so that the results stay on the grid. |
| 13 | Which named densities exist, and which values do they have? | `compact`, `default`, `comfortable`. Each density moves every space and height token one step down or up the scale. It does not multiply. All values stay on the 4px grid. |
| 6 | Do layout widths use rem? | Yes. A large user font size makes the content column wider. Each line keeps the same number of words. |
| 7 | Does radius use rem or px? | rem. Exception: `radius/round` (9999px) stays in px. |
| 14 | How does density change control type size? | It does not. Density changes space and height only. Elements still become denser, because the space around the text gets smaller. Limit: a control cannot be shorter than its line height, so the type size sets the lowest density. |
| 1 | Where is the map from tier to height? | Not necessary for controls after decision 2. Each control reads a semantic height token, and density multiplies it. |

### Open

None.

## 8. Conflicts and new questions

1. **Runtime density and line-height snap.** Resolved by decision 13. The grid is always 4px, so the build calculates the line heights. CSS `round()` is not necessary.
2. **Density in place of tiers.** Decided: yes (decision 2).
3. **Density driver.** Today, the theme driver `density` is a multiplier. After decision 13, it becomes one of the named densities. It sets the page default.
4. **Future scale of `data-density`.** CSS custom properties inherit, so nested elements work. Each new density value adds one CSS rule and no new tokens.
5. **Density and type size.** Resolved by decision 14. Density does not change type.

## 9. Work steps if approved

All decisions in section 7 are made.

1. Update `.claude/specs/token-system-spec.md`: the measure sections, the typography sections, and the driver list.
2. Update `docs/api-conventions.md`: sections 3, 5.2, and 6 (meaning of `size`).
3. Change `src/tokens/primitives.ts`: units, separate groups for layout and stroke, line heights on the grid.
4. Change `src/tokens/names.ts`: leading for each size, and the semantic control height tokens.
5. Change each control component: remove the `size` prop, read density, and update the docs and the Figma component.
6. Run `npm test` and `npm run test:e2e`.

## 10. Inventory

Made 2026-11-23 from `feat/overlays` at `a47ac11`. The counts are file counts.

### 10.1 Token code

| File | Change |
| --- | --- |
| `src/tokens/drivers.ts` | Change `density` from a number to a named density. Keep `layout` widths as numbers, but emit them in rem. |
| `src/tokens/primitives.ts` | Emit `dimension` in rem. Move `WIDTH` steps to a layout group. Add a stroke group in px. Emit radius steps in rem. |
| `src/tokens/names.ts` | Add `typography/{role}/leading/{size}`. Add the stroke and layout groups. Add semantic control height tokens. |
| `src/tokens/theme.ts` | Calculate line heights on the 4px grid. Emit one CSS rule for each named density (`[data-density]`). |
| `src/tokens/tokens.test.ts`, `src/tokens/names.test.ts` | Update the expected values and names. Add a check that each line height is on the grid. |
| `examples/pwa/theme.config.js` | Change the `density` value to a name. |

### 10.2 Specs and conventions

| File | Change |
| --- | --- |
| `.claude/specs/token-system-spec.md` | Driver list, measure sections, typography sections, units, densities. |
| `.claude/specs/theme-customization-spec.md` | The density control becomes a choice of names. |
| `.claude/specs/design-system-vision-spec.md` | Check the density text. |
| `docs/api-conventions.md` | Remove `size` from controls. Add the `data-density` rule. Text and graphics keep `size`. |
| `docs/rules.md` | Agent rules for density. |
| `docs/component-specs/*/spec.md` | 19 specs refer to density or `size`. Update each one. |

### 10.3 Components

| Group | Files | Change |
| --- | --- | --- |
| Controls with a `size` prop | Button, LinkButton, Input, NumberInput, OtpInput, Toggle, Checkbox, Radio, Switch, Slider, Progress, Meter (12) | Remove the `size` prop and its type. Read the control height token. |
| Graphics with a `size` prop | Icon, Avatar (2) | Change to `sm | md | lg`, the same as Text (decision 8). |
| Text | Text (1) | No API change. Reads the new leading tokens. |
| Other files that set `data-size` | Combobox, Field, Select, Toolbar (4) | Remove or change the `data-size` value. |
| CSS that reads `measure/size` | 11 files, `control.css` included | Read the control height token. |
| CSS that reads `measure/space` | 24 files | No change. Density changes the token values. |
| CSS that reads line height | 14 files | Read the new leading tokens. |
| CSS that reads radius | 16 files | No change. Only the unit changes. |
| CSS that reads border width | 12 files | Read the stroke tokens. |
| CSS that reads `measure/width` | Dialog, Drawer, Popover, Toast, Tooltip (5) | Read the layout group. |

### 10.4 Docs site and Figma

| Area | Change |
| --- | --- |
| `docs/components/*.mdx` | 25 pages show `size`. Change the controls to `data-density` examples. |
| `docs/api/*.md` | 21 API docs list `size`. |
| `docs/components/tokens/drivers.mdx` | Density driver text. |
| Theme tool (`docs-site/src/theme-tool/`) | `steps.tsx`, `ThemeTool.tsx`, `model.test.ts`: the density control. |
| Figma | Add density as a variable mode. Add the leading variables. Remove the `size` variant from 12 control components. |

### 10.5 Tests

| File | Change |
| --- | --- |
| `src/components/render.test.ts`, `components.test.ts` | Remove control `size` cases. Add `data-density` cases. |
| `e2e/*.spec.ts` | Check the 13 files for `size` use. |
| `npm test`, `npm run test:e2e` | Run both at the end. |

### 10.6 Size of the work

The largest part is the removal of `size` from 12 controls, with their specs, API docs, docs pages, and Figma components. The token code change is small: 4 source files and 2 test files.
