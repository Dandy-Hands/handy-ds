# Make kit hand-off

## The package

`handy-ds` is on public npm. The current version is 1.1.0. For a new version, increase `version` in `package.json` and push to `main`. The workflow `.github/workflows/publish.yml` tests and publishes it.

## In Figma

1. Open a project of the Dandy Hands team. Make a new Make file there. A file in Drafts cannot be published.
2. Select **Settings** > **Create a kit** > **Assemble your kit**.
3. Add the npm package `handy-ds`.
4. Do not add the library styles. They are a second copy of the colors, with different names. The package already has the colors.
5. Open the **Files** tab. In the `guidelines` folder, make two folders: `components` and `composition`.
6. On the Mac, run `open make-kit/guidelines`. Drag the files from the Finder window into the same folders in Make. Replace the files that Make generated.
7. Replace the text of `AGENTS.md` in Make with the text of `make-kit/AGENTS.md`. The original tells Make to use Tailwind.
8. Send this prompt: "Follow guidelines/setup.md. Remove Tailwind fully." Then check `package.json`: React is version 19, and Tailwind is not there.
9. Send the test prompt below. Check the result.
10. Select **Publish kit**. Add a name and a thumbnail. Check `package.json` and `vite.config.ts` in the publish settings. Select **Publish**.

## Test prompt

> Build the Reports page of Report Center, a web app for a marketing agency. Use top navigation and no sidebar. At the top, show a KPI card for Sessions with its change from last month. Below it, show a table of client reports with columns Report, Client and Status. The table can sort by name, filter by text, and select many rows. Show each status as a badge: Sent, Draft, Failed. Add an "Ask AI" button that opens a side panel with a short chat. Use only handy-ds components.

Check these points:

- The imports come from `handy-ds` only.
- The code has no Tailwind classes and no hex colors.
- Fonts and icons show correctly. No icon shows as a word.
- The sort, the filter and the row selection work.
- The side panel opens and closes.

## Components

- **Button**: Triggers an action in place.
- **LinkButton**: A link that looks like a primary Button.
- **Text**: Applies a typography role to a run of text.
- **ToggleGroup**: A group of buttons (`Toggle`) in one container, each pressed or not.
- **Toolbar**: A row of related controls with roving focus.
- **Switch**: An instant on/off control.
- **Tabs**: Switches between views in one place.
- **Menu**: A list of commands in a popup (`Menubar` for an app-style menu row, `ContextMenu` for a right-click menu).
- **NavigationMenu**: A site or section navigation bar.
- **Field**: One form value: label, input, help text, error.
- **Fieldset**: A heading over a group of Fields.
- **Form**: Checks Fields and submits their values.
- **TextInput**: A single-line field for free text.
- **PasswordInput**: A single-line field for a password, with a show/hide button.
- **SearchInput**: A single-line field for a search query, with a clear button.
- **EmailInput**: A single-line field for one email address, with a mail icon.
- **PhoneInput**: A single-line field for a phone number, with a mask.
- **UrlInput**: A single-line field for a web address, with a link icon.
- **TextArea**: A multi-line text field, with drag resize or auto grow.
- **NumberInput**: A single-line field for an exact number, with optional − and + steppers.
- **OtpInput**: A row of single-character boxes for a one-time code.
- **Checkbox**: A yes/no or multi-select choice (`Checkbox.Group` holds several).
- **Radio**: Pick one of 2–5 visible options (`Radio.Group` holds them).
- **Slider**: Picks a number or a range by dragging a thumb along a track.
- **Select**: A compact single-choice dropdown.
- **Combobox**: An input that filters options or accepts free text (`Autocomplete` for free text with suggestions).
- **Card**: A surface box for related content; a link card is clickable as a whole.
- **Carousel**: Shows a set of peer items one view at a time, with arrows, dots, swipe, and optional autoplay.
- **Dialog**: A box over the page for a short task that blocks the page.
- **AlertDialog**: Asks the user to confirm one action and waits for an answer.
- **Drawer**: A panel that slides in from a screen edge and blocks the page.
- **Popover**: A non-blocking panel of short content anchored to a trigger.
- **Tooltip**: A short text label that shows on hover or focus of a control.
- **PreviewCard**: A preview of a link's destination that shows on hover or focus of the link.
- **Accordion**: Show/hide sections with a trigger each.
- **Alert**: A static, sentiment-colored page message.
- **Toast**: A short message in the screen corner that closes by itself (`ToastProvider`, `useToast`).
- **Meter**: A static measurement inside a known range.
- **Progress**: How much of a running task is complete.
- **Icon**: Shows an SVG or glyph name in a text or status color and size.
- **Avatar**: A person's photo in a round frame, with initials or an icon as fallback.
- **Separator**: A line that marks a boundary between content groups.
- **Table**: A styled data table with themed rows and sort buttons.
- **Stack**: Places children in one column with a token gap.
- **Inline**: Places children in a row that wraps.
- **Tiles**: Places equal-size children in as many columns as fit.
- **Flex**: Places children in a row or column with full flexbox controls.
- **Grid**: Places children in columns, with `Grid.Item` for spans and starts.
- **Animate**: Plays a one-time entrance animation on each child.
- **Section**: A full-width band of a page with a background and a centered column.
- **Header**: The band at the top of a page (`<header>`).
- **Footer**: The band at the bottom of a page (`<footer>`).
- **Aside**: A column of supporting content beside the main content (`<aside>`).
- **Autocomplete**: Free text with suggestions.
- **ContextMenu**: A command list that opens on right-click.
- **Menubar**: An app-style row of menus.

## Gaps

These components do not exist. The guidelines tell Make to compose a substitute or to draw a placeholder.

- Badge
- Line, bar and donut charts
- KPI card
- Data table with built-in sort, filter and selection
- Pagination
- Date and date range picker
- Skeleton and spinner
- Empty, error and no-permission state
- Side panel that does not block the page, and chat messages

## Open problems

- Nobody tested the kit in Figma Make. The React version in Make is not confirmed.
- The Figma library does not match the code. See the audit: mainly the `size` variants.
- A TypeScript project with `skipLibCheck: false` gets one error about `culori` types.
- `fonts.css` loads from Google Fonts. A client with other fonts must load them.
- Changes in `docs/api` and `docs/compositions` do not update the kit by themselves. Run `node scripts/make-kit.js`, then add the files to the kit again.
