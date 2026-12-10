import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatHex } from 'culori';
import { buildTheme } from './theme.ts';
import { checkTokenName, SEM_TOKENS } from './names.ts';
import { ladder, wheel } from './primitives.ts';
import { offset } from './picks.ts';
import { withDefaults, defaultDrivers } from './drivers.ts';

const base = buildTheme();

const other = buildTheme({
  color: { primary: '#0f766e', secondary: '#be185d', neutral: '#78716c', lightness: { min: 0.15, max: 0.99 } },
  typography: { baseSize: 18, ratio: 1.2 },
  density: 'compact',
  radius: { control: 'round' },
  shadow: { strength: 0, softness: 0 },
});

const allPrims = (t: typeof base) => [...Object.keys(t.primitives.shared), ...Object.keys(t.primitives.light)];

test('primitive names are frozen: independent of driver values, all valid', () => {
  assert.deepEqual(allPrims(other), allPrims(base));
  assert.deepEqual(Object.keys(base.primitives.dark), Object.keys(base.primitives.light));
  for (const name of allPrims(base)) assert.equal(checkTokenName(name), null, name);
});

test('every semantic token is emitted once, and the set matches spec 7.8 (252)', () => {
  assert.equal(SEM_TOKENS.length, 252);
  assert.equal(new Set(SEM_TOKENS).size, 252);
  for (const name of SEM_TOKENS) assert.match(base.css, new RegExp(`${name.replaceAll('/', '-')}:`), name);
  const colorCount = SEM_TOKENS.filter((n) => n.startsWith('hds/sem/color/')).length;
  assert.equal(colorCount, 153);
});

test('hue wheel: 11 slots, anchors exact, default secondary = primary + 163.6°', () => {
  const w = wheel(withDefaults());
  assert.equal(w.hues.length, 11);
  assert.equal(w.secondarySlot, 5);
  const gap = (w.hues[5] - w.hues[0] + 360) % 360;
  assert.ok(Math.abs(gap - 163.64) < 0.01, String(gap));
  // The exact brand color lands on its nearest stop, in both modes.
  assert.equal(formatHex(base.primitives.light['hds/prim/color/hue-0/600']), '#0069ca');
  assert.ok(Object.values(base.primitives.dark).some((v) => v.startsWith('oklch') && formatHex(v) === '#0069ca'));
});

test('hue wheel: proportional gaps around a set secondary', () => {
  const w = wheel(withDefaults({ color: { primary: 'oklch(60% 0.15 0)', secondary: 'oklch(60% 0.15 90)' } }));
  assert.equal(w.secondarySlot, 3); // round(11 × 90 / 360) = 3 gaps on the short arc
  assert.ok(Math.abs(w.hues[3] - 90) < 0.01);
});

test('role map: system roles never share a slot; explicit roles are honored', () => {
  const w = wheel(withDefaults());
  const sys = [w.roleSlot.danger, w.roleSlot.warning, w.roleSlot.success, w.roleSlot.info];
  assert.equal(new Set(sys).size, 4);
  const set = wheel(withDefaults({ roles: { danger: 'hue-7' } }));
  assert.equal(set.roleSlot.danger, 7);
  assert.throws(() => wheel(withDefaults({ roles: { danger: 'hue-2', info: 'hue-2' } })), /already used/);
  assert.throws(() => wheel(withDefaults({ roles: { danger: 'hue-11' } })), /expected hue-0/);
  assert.equal(base.primitives.light['hds/prim/color/danger/600'], `{hds/prim/color/hue-${w.roleSlot.danger}/600}`);
});

test('lightness ladder: monotonic; dark is inverted; contrast bends it', () => {
  const base = defaultDrivers.color.lightness;
  const l = ladder(base, false);
  assert.deepEqual(ladder(base, true), [...l].reverse());
  // Strength 0 is even steps, whatever the curve; the ends always land on max and min.
  const even = ladder({ ...base, curve: 'ease-in', strength: 0 }, false);
  assert.deepEqual(even, ladder({ ...base, curve: 'linear' }, false));
  assert.deepEqual([even[0], even[10]], [base.max, base.min]);
  assert.throws(() => ladder({ ...base, min: 0.9, max: 0.2 }, false));
});

test('state offsets follow the spec 5.2 edge rules', () => {
  assert.equal(offset('primary/600', 1), 'primary/700');
  assert.equal(offset('primary/900', 2), 'primary/700'); // past 950: other direction
  assert.equal(offset('white', 1), 'neutral/50');
  assert.equal(offset('black', 2), 'neutral/900');
  assert.equal(offset('transparent', 1, 'primary/700'), 'primary/50');
  assert.equal(offset('transparent', 2, 'neutral/50', 'primary'), 'primary/800');
});

test('derived states, picks, dark overrides', () => {
  const c = base.colors.light.default;
  assert.equal(c['action/primary/hover/bg'], 'primary/700');
  assert.equal(c['action/primary/selected/bg'], 'primary/800');
  assert.equal(c['action/secondary/hover/bg'], 'primary/50');
  assert.equal(c['action/danger/disabled/fg'], 'neutral/400');
  assert.equal(c['field/hover/border'], 'neutral/600');
  assert.equal(c['field/checked/border'], 'primary/600');

  const t = buildTheme({
    picks: {
      'action/primary/default/bg': 'secondary/600',
      'action/primary/hover/bg': 'secondary/900',
      'content/accent/fg': { light: 'primary/700', dark: 'primary/300' },
    },
  });
  assert.equal(t.colors.light.default['action/primary/active/bg'], 'secondary/800'); // derives from the new base
  assert.equal(t.colors.light.default['action/primary/hover/bg'], 'secondary/900'); // explicit state override
  assert.equal(t.colors.dark.default['content/accent/fg'], 'primary/300');
  assert.match(t.css, /\[data-mode="dark"\] \{[^}]*--hds-sem-color-content-accent-fg: var\(--hds-prim-color-primary-300\);/);

  assert.throws(() => buildTheme({ picks: { 'action/primary/bogus': 'primary/600' } }), /unknown color pick/);
  assert.throws(() => buildTheme({ picks: { 'content/default/fg': 'primary/650' } }), /bad pick/);
  assert.throws(() => buildTheme({ picks: { 'content/default/fg': 'hue-2/600' } }), /bad pick/); // slots: data viz only
  buildTheme({ picks: { 'graphic/categorical/1': 'hue-2/600' } });
});

test('driver change regenerates primitives; picks are unchanged', () => {
  assert.notEqual(other.primitives.light['hds/prim/color/hue-0/600'], base.primitives.light['hds/prim/color/hue-0/600']);
  assert.equal(other.primitives.shared['hds/prim/dimension/400'], '1rem'); // density does not change primitives
  assert.equal(other.other['hds/sem/measure/space/400'], '{hds/prim/dimension/300}'); // compact: one step down
  assert.equal(other.other['hds/sem/radius/control'], '{hds/prim/radius/round}');
  assert.equal(other.other['hds/sem/elevation/raised'], 'none');
  assert.equal(other.other['hds/sem/typography/body/size/md'], '{hds/prim/typography/scale/3}');
  assert.equal(other.other['hds/sem/typography/body/size/lg'], '{hds/prim/typography/scale/4}');
  assert.equal(other.colors.light.default['action/primary/default/bg'], base.colors.light.default['action/primary/default/bg']);
});

test('css: var() refs, modes, contexts, sections and reset emitted', () => {
  const { css } = base;
  assert.match(css, /--hds-sem-color-action-primary-default-bg: var\(--hds-prim-color-primary-600\);/);
  assert.match(css, /--hds-prim-color-danger-600: var\(--hds-prim-color-hue-\d+-600\);/);
  assert.match(css, /\[data-mode="dark"\] \{/);
  assert.match(css, /\[data-context="on-primary"\],\n {2}\[data-section="hero"\] \{/);
  assert.match(css, /\[data-context="on-secondary"\] \{/);
  assert.match(css, /\[data-context="default"\] \{\n[^}]*--hds-sem-color-surface-base-bg: var\(--hds-prim-color-neutral-100\);/);
  assert.doesNotMatch(css, /\{hds\//);

  const sys = buildTheme({ mode: 'system', sections: { footer: 'dark' } }).css;
  assert.match(sys, /@media \(prefers-color-scheme: dark\) \{\n {4}:root \{/);
  assert.match(sys, /\[data-mode="dark"\],\n {2}\[data-section="footer"\] \{/);
  assert.match(buildTheme({ mode: 'dark' }).css, /:root,\n {2}\[data-mode="dark"\] \{/);
});

test('bad sections and text styles are rejected', () => {
  assert.throws(() => buildTheme({ sections: { 'x"]{}': 'on-primary' } }), /bad section/);
  assert.throws(() => buildTheme({ sections: { hero: 'sepia' as never } }), /unknown target/);
  assert.throws(() => buildTheme({ typography: { styles: { caption: { size: { sm: 0 } } } } }), /scale step/);
});

test('contrast: default drivers pass every pair, both modes, every context', () => {
  assert.deepEqual(base.contrast, []);
});

test('contrast: holds for brand colors around the hue wheel', () => {
  const brands = ['#0f766e', '#be185d', '#e11d48', '#7c3aed', '#15803d', '#c2410c', '#facc15', '#111827', '#0ea5e9', '#a3a3a3'];
  for (const primary of brands) {
    for (const secondary of [undefined, ...brands]) {
      const t = buildTheme({ color: { primary, secondary } });
      assert.deepEqual(t.contrast, [], `primary ${primary}, secondary ${secondary}`);
    }
  }
});

test('contrast: a bad pick is caught', () => {
  const t = buildTheme({ picks: { 'content/default/fg': 'neutral/300' } });
  assert.ok(t.contrast.some((f) => f.fg === 'hds/sem/color/content/default/fg' && f.mode === 'light'));
});

test('meta is not a driver: buildTheme ignores it', () => {
  const t = buildTheme({ meta: { client: 'Acme', version: '0.0.1' } });
  assert.equal(t.css, buildTheme().css);
  assert.equal('meta' in t.drivers, false);
});

test('width tokens: page widths are drivers, component widths are scale steps', () => {
  const wide = buildTheme({ layout: { contentWidth: 1400, contentWidthNarrow: 700 }, density: 'comfortable' });
  assert.equal(wide.primitives.shared['hds/prim/width/content'], '87.5rem'); // density does not change it
  assert.equal(wide.primitives.shared['hds/prim/width/content-narrow'], '43.75rem');
  assert.equal(wide.other['hds/sem/measure/width/content'], '{hds/prim/width/content}');
  assert.equal(wide.primitives.shared['hds/prim/width/8000'], '20rem');
  assert.equal(wide.other['hds/sem/measure/width/8000'], '{hds/prim/width/8000}');
  assert.match(base.css, /--hds-sem-measure-width-content-narrow: var\(--hds-prim-width-content-narrow\);/);
  assert.throws(() => buildTheme({ layout: { contentWidth: 600, contentWidthNarrow: 700 } }), /contentWidthNarrow/);
  assert.throws(() => buildTheme({ layout: { contentWidthNarrow: 0 } }), /contentWidthNarrow/);
});

test('media scrim tokens: six color tokens, not picks, emitted in every mode block', () => {
  for (const tone of ['dark', 'light']) {
    for (const s of ['subtle', 'medium', 'strong']) {
      assert.ok(SEM_TOKENS.includes(`hds/sem/color/overlay/media/${tone}/${s}`), `${tone}/${s}`);
    }
  }
  assert.match(base.css, /--hds-sem-color-overlay-media-dark-strong: color-mix\(in oklch, var\(--hds-prim-color-black\) 60%, transparent\);/);
  assert.match(base.css, /--hds-sem-color-overlay-media-light-subtle: color-mix\(in oklch, var\(--hds-prim-color-white\) 20%, transparent\);/);
  assert.throws(() => buildTheme({ picks: { 'overlay/media/dark/strong': 'primary/600' } }), /unknown color pick/);
});

test('motion: duration driver scales every duration, 0 = no motion, reduced motion zeroes them', () => {
  assert.equal(base.primitives.shared['hds/prim/motion/duration/300'], '300ms');
  assert.equal(buildTheme({ motion: { duration: 2 } }).primitives.shared['hds/prim/motion/duration/300'], '600ms');
  assert.equal(buildTheme({ motion: { duration: 0 } }).primitives.shared['hds/prim/motion/duration/500'], '0ms');
  assert.match(base.css, /prefers-reduced-motion: reduce\) \{\s+:root \{\s+--hds-prim-motion-duration-100: 0ms;/);
  assert.throws(() => buildTheme({ motion: { duration: -1 } }), /motion.duration/);
});

test('units: rem for space, size, radius; px for stroke and round', () => {
  const p = base.primitives.shared;
  assert.equal(p['hds/prim/dimension/050'], '0.125rem');
  assert.equal(p['hds/prim/dimension/1000'], '2.5rem');
  assert.equal(p['hds/prim/radius/200'], '0.5rem');
  assert.equal(p['hds/prim/radius/round'], '9999px');
  assert.equal(p['hds/prim/border/025'], '1px');
});

test('density: named, step shift, one CSS rule per density', () => {
  const at = (t: typeof base, name: string) => t.other[`hds/sem/${name}`];
  assert.equal(at(base, 'measure/control/1000'), '{hds/prim/dimension/1000}');
  assert.equal(at(other, 'measure/control/1000'), '{hds/prim/dimension/800}');
  assert.equal(at(buildTheme({ density: 'comfortable' }), 'measure/control/1000'), '{hds/prim/dimension/1200}');
  assert.equal(at(other, 'measure/space/050'), '{hds/prim/dimension/050}'); // clamped at the scale end
  assert.equal(at(other, 'measure/size/1000'), '{hds/prim/dimension/1000}'); // size: density does not change it
  assert.match(base.css, /\[data-density="compact"\] \{[^}]*--hds-sem-measure-space-400: var\(--hds-prim-dimension-300\);/);
  assert.throws(() => buildTheme({ density: 'tight' as never }), /density/);
});

test('line heights: on the 4px grid, never under 1.1 x the font size', () => {
  const px = (v: string) => Number(v.replace('rem', '')) * 16;
  assert.equal(px(base.other['hds/sem/typography/body/leading/md']), 24);
  assert.equal(px(base.other['hds/sem/typography/label/leading/md']), 20);
  assert.equal(px(base.other['hds/sem/typography/caption/leading/md']), 20);
  assert.equal(px(base.other['hds/sem/typography/body/leading/lg']), 32);
  assert.equal(px(base.other['hds/sem/typography/headline/leading/md']), 32);
  assert.equal(px(base.other['hds/sem/typography/display/leading/md']), 44);
  for (const t of [base, other]) {
    for (const [name, v] of Object.entries(t.other)) {
      if (!name.includes('/leading/')) continue;
      assert.equal(Math.round(px(v) * 1000) % 4000, 0, `${name} = ${v}`);
      const size = t.primitives.shared[t.other[name.replace('/leading/', '/size/')].slice(1, -1)];
      assert.ok(px(v) >= px(size) * 1.1, name);
    }
  }
});
