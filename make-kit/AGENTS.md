figma-make-app

React + Vite project running inside Figma Make. UI is built with the `handy-ds` package. **No Tailwind.**

This file is supplied as project instructions at the start of each task. Do not reread it before opening source.

## Read first

Read `guidelines/Guidelines.md` before any UI work. Read `guidelines/setup.md` before you touch the entry file, CSS or config.

## Development server

A Vite development server is already running on `$PORT` (default 8443). Do not start it. The preview panel shows the app, and source changes reload at once.

## Project structure

- `src/main.tsx` - React entry; imports the three `handy-ds` CSS files, then `src/index.css`, and mounts `src/App.tsx` into `#root`
- `src/App.tsx` - main application component, the usual starting point
- `src/index.css` - global CSS for page layout only
- `index.html` - Vite HTML shell
- `package.json` - dependencies and scripts
- `vite.config.ts` - Vite with React and Figma Make plugins, plus the `@` alias for `src`
- `.mise.toml` - Node.js and pnpm versions

## Styling

- Never use Tailwind or any utility class. If the project still has it, remove it: the `tailwindcss` and `@tailwindcss/vite` packages, the plugin in `vite.config.ts`, and `@import 'tailwindcss'` in `src/index.css`.
- Use `handy-ds` components and their props for layout, spacing, typography and states.
- Where a prop cannot do it, write plain CSS that reads `--hds-sem-*` variables. No hex colors.

## Verification

Run `pnpm exec tsc --noEmit && pnpm build` once after editing.
