import { defineConfig, type Plugin } from 'vite';
import { buildTheme } from './src/tokens/theme.ts';

// Peer/runtime deps stay external; culori is bundled into tokens.js (build-time tool only).
const external = (id: string) => /^(react|react-dom|@base-ui\/react)(\/|$)/.test(id) || id.startsWith('node:');

// The default theme's fonts plus the icon font. A client with its own font drivers loads those itself.
const defaultFonts = [
  'Inter:wght@400;500;600;700',
  'Source+Serif+4:wght@400;500;600;700',
  'Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,400,0..1,0',
].map((f) => `@import url('https://fonts.googleapis.com/css2?family=${f}&display=${f.startsWith('Material') ? 'block' : 'swap'}');`).join('\n') + '\n';

// Ships the default theme next to styles.css: a starting point, and what the examples use
// before a client generates its own with `hds-theme`.
const defaultTheme: Plugin = {
  name: 'hds-default-theme',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'theme.css', source: buildTheme().css });
    this.emitFile({ type: 'asset', fileName: 'fonts.css', source: defaultFonts });
  },
};

export default defineConfig({
  plugins: [defaultTheme],
  build: {
    lib: {
      entry: { index: 'src/index.ts', tokens: 'src/tokens/index.ts' },
      formats: ['es'],
      cssFileName: 'styles',
    },
    rolldownOptions: { external },
    sourcemap: false,
  },
});
