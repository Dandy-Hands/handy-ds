// The component invariant (CLAUDE.md, token spec section 1): components read semantic tokens
// only. If every var() a component uses is an existing --hds-sem-* name, then a driver change
// or a mapping change re-themes it with zero component edits.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { buildTheme } from '../tokens/theme.ts';

const dir = new URL('./', import.meta.url);
const files = readdirSync(dir).filter((f) => /\.(css|tsx?)$/.test(f) && !f.endsWith('.test.ts'));
const declared = new Set(buildTheme().css.match(/--hds-sem-[a-z0-9-]+(?=:)/g));

test('no component file references a primitive', () => {
  for (const f of files) assert.doesNotMatch(readFileSync(new URL(f, dir), 'utf8'), /--hds-prim-/, f);
});

test('every semantic token a component reads exists in the theme', () => {
  for (const f of files) {
    for (const name of readFileSync(new URL(f, dir), 'utf8').match(/--hds-sem-[a-z0-9-]+/g) ?? []) {
      assert.ok(declared.has(name), `${f}: ${name} is not a semantic token`);
    }
  }
});

test('every component CSS rule lives in an hds layer', () => {
  for (const f of files.filter((f) => f.endsWith('.css'))) {
    assert.match(readFileSync(new URL(f, dir), 'utf8'), /@layer hds\.(components|base) \{/, f);
  }
});

// docs/api/index.md is what a consuming agent reads first. A component that ships without a row
// there is invisible to every agent building a client app, so shipping one is a test failure.
test('every exported component has a row in docs/api/index.md', () => {
  const index = readFileSync(new URL('../index.ts', dir), 'utf8');
  const exported = (index.match(/export \{([^}]*)\}/g) ?? [])
    .flatMap((line) => line.replace(/export \{|\}/g, '').split(','))
    .map((name) => name.trim())
    .filter((name) => name && !name.startsWith('type '));
  const api = readFileSync(new URL('../../docs/api/index.md', dir), 'utf8');
  // A part of a family (Toggle, useToast) may be named in backticks in its family's row instead.
  for (const name of exported) {
    assert.ok(api.includes(`| ${name} |`) || api.includes('`' + name + '`'), `docs/api/index.md does not name ${name}`);
  }
});
