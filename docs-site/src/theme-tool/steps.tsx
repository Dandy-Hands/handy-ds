// The 8 steps of the theme tool (theme-customization-spec.md section 3).
// Samples inside `.hds-live` render with the theme under edit; the rest of the chrome keeps
// the default theme (interview F2).
import { useEffect, useState } from 'react';
import { Alert, Button, TextInput } from 'handy-ds';
import { CURVES, defaultDrivers, withDefaults, type DriverInput, type Drivers, type Pick, type RadiusStep, type BorderStep } from '../../../src/tokens/drivers.ts';
import { contextPicks, defaultPicks } from '../../../src/tokens/picks.ts';
import { ladder, wheel } from '../../../src/tokens/primitives.ts';
import { BORDER_ROLE, COLOR_TOKENS, CONTENT_ROLE, DENSITY, ELEVATION, LEVEL, PRIORITY, SENTIMENT, SEQUENTIAL, SHAPE_ROLE, SPACE, SYSTEM_ROLES, TEXT_PROP, TEXT_ROLE, TEXT_SIZE } from '../../../src/tokens/names.ts';
import { buildTheme, cssVar, TEXT_STYLES } from '../../../src/tokens/theme.ts';
import { ColorField, LightnessRange, Pop, Reset, Slider, Steps, SwatchGrid, SLOTS, STOP_LIST } from './controls.tsx';
import { bestFg, followsBg, getIn, pairFailure, pickColor, setIn, withPickPart, type Path, type Theme } from './model.ts';

export type Ctx = 'default' | 'on-primary' | 'on-secondary';
export interface StepProps {
  state: DriverInput;
  d: Drivers;
  theme: Theme;
  set: (path: Path, value: unknown) => void;
  mode: 'light' | 'dark';
  setMode: (m: 'light' | 'dark') => void;
  /** Token to scroll to and open in step 2 (from the contrast report). */
  focus?: { ctx: Ctx; token: string };
}

const v = (name: string) => `var(${cssVar(name)})`;
const Live = ({ mode, children, className = '' }: { mode: 'light' | 'dark'; children: React.ReactNode; className?: string }) => (
  <div className={`hds-live tt-live ${className}`} data-mode={mode}>{children}</div>
);

function ModeSwitch({ mode, setMode, fails }: Pick2<StepProps, 'mode' | 'setMode'> & { fails?: Theme['contrast'] }) {
  return (
    <div className="tt-steps tt-modeswitch" role="group" aria-label="Palette mode">
      {(['light', 'dark'] as const).map((m) => {
        const count = fails?.filter((f) => f.mode === m).length;
        return (
          <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>
            {m}{!!count && <span className="tt-badge tt-bad" title="Contrast failures">{count}</span>}
          </button>
        );
      })}
    </div>
  );
}
type Pick2<T, K extends keyof T> = { [P in K]: T[P] };

// ---------- Step 1: Brand colors ----------

export function BrandColors(p: StepProps) {
  const { d, theme, set, mode, setMode } = p;
  const w = theme.primitives.wheel;
  const def = defaultDrivers.color;
  const dark = mode === 'dark';
  return (
    <>
      <ColorField label="Primary" value={d.color.primary} def={def.primary} onChange={(x) => set(['color', 'primary'], x)} />

      <div className="tt-control">
        <label className="tt-check">
          <input type="checkbox" checked={d.color.secondary === undefined}
            onChange={(e) => set(['color', 'secondary'], e.target.checked ? undefined : pickColor(theme, 'light', 'secondary/600'))} />
          Use the default secondary: primary + 163.6° (lands at {w.hues[w.secondarySlot].toFixed(0)}°)
          <span className="tt-chip" style={{ background: pickColor(theme, 'light', 'secondary/600') ?? undefined }} />
        </label>
      </div>
      {d.color.secondary !== undefined && (
        <ColorField label="Secondary" value={d.color.secondary} onChange={(x) => set(['color', 'secondary'], x)} />
      )}

      <ModeSwitch mode={mode} setMode={setMode} />

      <div className="tt-control">
        <label className="tt-check">
          <input type="checkbox" checked={d.color.neutral !== undefined}
            onChange={(e) => set(['color', 'neutral'], e.target.checked ? pickColor(theme, 'light', 'neutral/500') : undefined)} />
          Set a neutral color (replaces the tint)
        </label>
      </div>
      {d.color.neutral !== undefined
        ? <ColorField label="Neutral" value={d.color.neutral} onChange={(x) => set(['color', 'neutral'], x)} />
        : dark
          ? <Slider key="darkTint" label="Dark neutral tint" value={d.color.darkNeutralTint ?? d.color.neutralTint} def={d.color.neutralTint} min={0} max={0.3} step={0.01}
              onChange={(x) => set(['color', 'darkNeutralTint'], x)} hint="Relative chroma of the neutral scale, at the primary hue." />
          : <Slider key="tint" label="Neutral tint" value={d.color.neutralTint} def={def.neutralTint} min={0} max={0.3} step={0.01}
              onChange={(x) => set(['color', 'neutralTint'], x)} hint="Relative chroma of the neutral scale, at the primary hue." />}

      {dark ? (
        <>
          <Slider label="Dark chroma floor" value={d.color.darkFloor ?? d.color.floor} def={d.color.floor} min={0} max={1} step={0.05}
            onChange={(x) => set(['color', 'darkFloor'], x)} hint="Lowest relative chroma of the 9 generated slots." />
          <LightnessControls mode="dark" d={d} set={set} />
          <Slider label="Dark chroma" value={d.color.darkChroma} def={def.darkChroma} min={0.4} max={1} step={0.05}
            onChange={(x) => set(['color', 'darkChroma'], x)} hint="Scales the chroma of every dark ramp." />
        </>
      ) : (
        <>
          <Slider label="Chroma floor" value={d.color.floor} def={def.floor} min={0} max={1} step={0.05}
            onChange={(x) => set(['color', 'floor'], x)} hint="Lowest relative chroma of the 9 generated slots." />
          <LightnessControls mode="light" d={d} set={set} />
        </>
      )}

      <PaletteGrid d={d} theme={theme} mode={mode} />
      <RoleMap {...p} />
      <HueWheel theme={theme} />
    </>
  );
}

function LightnessControls({ mode, d, set }: Pick2<StepProps, 'mode' | 'd' | 'set'>) {
  const key = mode === 'dark' ? 'darkLightness' : 'lightness';
  const name = mode === 'dark' ? 'Dark lightness' : 'Lightness';
  const value = d.color[key];
  const def = defaultDrivers.color[key];
  return (
    <>
      <LightnessRange label={name} min={value.min} max={value.max} def={def}
        onChange={(x) => { set(['color', key, 'min'], x.min); set(['color', key, 'max'], x.max); }} />
      <Steps label={`${name} curve`} options={CURVES} value={value.curve} def={def.curve} onChange={(x) => set(['color', key, 'curve'], x)} />
      {value.curve !== 'linear' && (
        <Slider label={`${name} curve strength`} value={value.strength} def={def.strength} min={0} max={1} step={0.05}
          onChange={(x) => set(['color', key, 'strength'], x)} hint="0 gives even steps. 1 gives the full curve." />
      )}
    </>
  );
}

const nearest = (lad: number[], l: number) => lad.reduce((b, x, i) => (Math.abs(x - l) < Math.abs(lad[b] - l) ? i : b), 0);

export function PaletteGrid({ d, theme, mode }: { d: Drivers; theme: Theme; mode: 'light' | 'dark' }) {
  const w = theme.primitives.wheel;
  const dark = mode === 'dark';
  const lad = ladder(dark ? d.color.darkLightness : d.color.lightness, dark);
  const prims = theme.primitives[mode];
  const roles = (i: number) => (Object.entries(w.roleSlot) as [string, number][]).filter(([, s]) => s === i).map(([r]) => r);
  const anchors: Record<string, number> = { 'hue-0': nearest(lad, w.primary.l) };
  if (w.secondary) anchors[`hue-${w.secondarySlot}`] = nearest(lad, w.secondary.l);
  if (w.neutral) anchors.neutral = nearest(lad, w.neutral.l);
  // One short label per row (first role, else slot number). The rest is in the tooltip.
  const row = (scale: string, short: string, detail: string, names: string[]) => (
    <tr key={scale}>
      <th scope="row" title={[scale, names.join(', '), detail].filter(Boolean).join(' · ')}>
        {names[0] ?? short}{names.length > 1 && <small> +{names.length - 1}</small>}
      </th>
      {STOP_LIST.map((st, k) => {
        const val = prims[`hds/prim/color/${scale}/${st}`];
        return (
          <td key={st} title={`${scale}/${st}: ${val}`} style={{ background: val }} className={anchors[scale] === k ? 'tt-anchor' : ''}>
            {anchors[scale] === k && <span className="tt-sr">anchor</span>}
          </td>
        );
      })}
    </tr>
  );
  return (
    <div className="tt-grid-wrap">
      <table className="tt-grid" aria-label={`${mode} palette`}>
        <thead>
          <tr>
            <th scope="col">slot</th>
            {STOP_LIST.map((st, k) => <th key={st} scope="col">{st}<br /><small>{lad[k].toFixed(2)}</small></th>)}
          </tr>
        </thead>
        <tbody>
          {w.hues.map((h, i) => row(`hue-${i}`, `${i}`, `hue ${h.toFixed(0)}° · chroma ${w.rc[i].toFixed(2)}`, roles(i)))}
          {row('neutral', 'neutral', w.neutral ? 'from your neutral color' : `tint ${(dark ? d.color.darkNeutralTint : undefined) ?? d.color.neutralTint}`, ['neutral'])}
        </tbody>
      </table>
      <div className="tt-grid__fixed">
        <span style={{ background: prims['hds/prim/color/white'] }} title="white" />white
        <span style={{ background: prims['hds/prim/color/black'] }} title="black" />black
      </div>
    </div>
  );
}

/** View-only hue wheel (interview I2): slots, anchors, and the two arcs between the anchors. */
export function HueWheel({ theme }: { theme: Theme }) {
  const w = theme.primitives.wheel;
  const [c, r] = [110, 84];
  const at = (deg: number, rad = r) => [c + rad * Math.sin((deg * Math.PI) / 180), c - rad * Math.cos((deg * Math.PI) / 180)];
  const sHue = w.hues[w.secondarySlot];
  const arc = ((sHue - w.hues[0]) % 360 + 360) % 360;
  const [x1, y1] = at(w.hues[0], r + 14);
  const [x2, y2] = at(sHue, r + 14);
  const R = r + 14;
  return (
    <figure className="tt-wheel">
      <svg viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="Hue wheel">
        <circle cx={c} cy={c} r={r} fill="none" stroke="currentColor" strokeOpacity={0.15} />
        <path d={`M ${x1} ${y1} A ${R} ${R} 0 ${arc > 180 ? 1 : 0} 1 ${x2} ${y2}`} fill="none" stroke="currentColor" strokeWidth={2} />
        <path d={`M ${x2} ${y2} A ${R} ${R} 0 ${arc > 180 ? 0 : 1} 1 ${x1} ${y1}`} fill="none" stroke="currentColor" strokeWidth={2} strokeDasharray="3 4" />
        {w.hues.map((h, i) => {
          const [x, y] = at(h);
          const anchor = i === 0 || i === w.secondarySlot;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={anchor ? 11 : 8} fill={pickColor(theme, 'light', `hue-${i}/500`)!}
                stroke={anchor ? 'currentColor' : 'none'} strokeWidth={2}><title>{`hue-${i}: ${h.toFixed(0)}°`}</title></circle>
              <text x={at(h, r - 22)[0]} y={at(h, r - 22)[1]} fontSize="9" textAnchor="middle" dominantBaseline="middle">{i}</text>
            </g>
          );
        })}
        <text x={c} y={c - 6} fontSize="11" textAnchor="middle">{w.secondarySlot} + {11 - w.secondarySlot} gaps</text>
        <text x={c} y={c + 10} fontSize="10" textAnchor="middle" opacity={0.7}>arc {arc.toFixed(0)}°</text>
      </svg>
      <figcaption>Solid arc: primary to secondary, clockwise. The slots split each arc in proportion to its length.</figcaption>
    </figure>
  );
}

// ---------- Step 1, continued: system roles ----------

function RoleMap({ state, theme, set, mode }: StepProps) {
  const [open, setOpen] = useState<string | null>(null);
  const w = theme.primitives.wheel;
  const autoSlot = (role: string) => {
    try {
      return getAuto(state, role);
    } catch {
      return null;
    }
  };
  const ramp = (i: number) => (
    <span className="tt-ramp" aria-hidden="true">
      {STOP_LIST.map((stop) => <span key={stop} style={{ background: theme.primitives[mode][`hds/prim/color/hue-${i}/${stop}`] }} />)}
    </span>
  );
  return (
    <>
      <h3>System roles</h3>
      {SYSTEM_ROLES.map((role) => {
        const explicit = state.roles?.[role];
        const used = new Set(SYSTEM_ROLES.filter((r) => r !== role).map((r) => w.roleSlot[r]));
        const auto = autoSlot(role);
        const pick = (slot: string | undefined) => {
          set(['roles', role], slot);
          setOpen(null);
        };
        return (
          <Pop key={role} title={`${role} ramp`} open={open === role} onOpenChange={(o) => setOpen(o ? role : null)} content={
            <div className="tt-role__options" role="group" aria-label={`${role} slot`}>
              <button type="button" aria-pressed={explicit === undefined} onClick={() => pick(undefined)}>
                auto{auto !== null ? ` (hue-${auto})` : ''}
              </button>
              {SLOTS.map((slot, i) => (
                <button key={slot} type="button" aria-pressed={explicit === slot}
                  disabled={used.has(i)} title={used.has(i) ? `${slot} is used by another system role` : slot}
                  onClick={() => pick(slot)}>
                  {ramp(i)}{slot}
                </button>
              ))}
            </div>
          }>
            <button type="button" className="tt-role">
              <span className="tt-role__name">{role}</span>
              {ramp(w.roleSlot[role])}
              <small>hue-{w.roleSlot[role]}{explicit === undefined && ' (auto)'}</small>
            </button>
          </Pop>
        );
      })}
      <p className="tt-hint">No two system roles share a slot. A system role can share a slot with primary or secondary.</p>
    </>
  );
}

const getAuto = (state: DriverInput, role: string) =>
  wheel(withDefaults(setIn(state, ['roles', role], undefined))).roleSlot[role as (typeof SYSTEM_ROLES)[number]];

// ---------- Step 2: Color application ----------

const CATEGORIES = ['surface', 'action', 'field', 'content', 'graphic', 'feedback', 'focus', 'overlay'] as const;
type Axis = readonly (readonly [string, string])[];
const axis = (ids: readonly string[]): Axis => ids.map((id) => [id, id[0].toUpperCase() + id.slice(1)]);
const ACTION_STATES: Axis = [['default', 'Resting'], ['hover', 'Hover'], ['active', 'Active'], ['selected', 'Selected'], ['disabled', 'Disabled']];
const FIELD_STATES: Axis = [['default', 'Resting'], ['hover', 'Hover'], ['focus', 'Focus'], ['error', 'Error'], ['checked', 'Checked'], ['disabled', 'Disabled']];
const PROPS: Axis = [['bg', 'Background'], ['fg', 'Content'], ['border', 'Border']];
const DATAVIZ = /^graphic\/(categorical|sequential|diverging)\//;
/** The default-state token a derived token belongs to. */
const baseOf = (key: string) => {
  if (key === 'content/link/hover/fg') return 'content/link/fg';
  const s = key.split('/');
  if (s[0] === 'action') return s[2] === 'disabled' ? `action/disabled/${s[3] === 'fg' ? 'fg' : 'bg'}` : `action/${s[1]}/default/${s[3]}`;
  if (s[0] === 'field') return s[1] === 'disabled' ? `field/disabled/${s[2] === 'placeholder' ? 'fg' : 'bg'}` : `field/default/${s[2]}`;
  return key;
};
/** Resolved value of a pick key in one mode and context. The Action disabled pair has no token of its own. */
const resolved = (theme: Theme, mode: 'light' | 'dark', ctx: Ctx, key: string) =>
  theme.colors[mode][ctx][key.startsWith('action/disabled/') ? key.replace('action/', 'action/primary/') : key];

/**
 * Fg picks the tool set on its own in this session. They keep following their bg until the
 * person picks the fg (interview J4). ponytail: session memory only; a reload treats them as set.
 */
const autoFg = new Set<string>();

export function ColorApplication(p: StepProps) {
  const { state, d, theme, set, mode, setMode, focus } = p;
  const [ctx, setCtx] = useState<Ctx>(focus?.ctx ?? 'default');
  const [open, setOpen] = useState<string | null>(focus?.token ?? null);
  const [note, setNote] = useState('');
  useEffect(() => {
    if (focus) (document.getElementById(`pick-${focus.ctx}-${focus.token}`) ?? document.getElementById(`pick-${focus.ctx}-${baseOf(focus.token)}`))?.scrollIntoView({ block: 'center' });
  }, [focus]);
  const defaults = defaultPicks(theme.primitives.wheel);
  const ctxDefaults = ctx === 'default' ? {} : contextPicks(ctx);
  const rowKeys = ctx === 'default'
    ? Object.keys(defaults)
    : [...new Set([...Object.keys(ctxDefaults), ...Object.keys(state.contexts?.[ctx] ?? {})])];
  const derived = COLOR_TOKENS.filter((k) => !(k in defaults) && k !== 'overlay/scrim');
  const pathOf = (key: string): Path => (ctx === 'default' ? ['picks', key] : ['contexts', ctx, key]);
  const fails = theme.contrast.filter((f) => f.context === ctx);
  // An action bg fails only against the surfaces. A bg and content failure shows on the content cell.
  const failsOf = (key: string) => fails.filter((f) =>
    (f.fg.endsWith(`/color/${key}`) || f.bg.endsWith(`/color/${key}`)) && !followsBg(short(f.fg), key));

  // An action bg leads its fg. When a new bg makes an unset (or auto-set) fg fail 4.5:1, the
  // tool picks the neutral fg with the most contrast, in the same undo step (interview J4).
  const setPick = (key: string, path: Path, explicit: Pick | undefined, part: 'light' | 'dark', val: string | undefined) => {
    autoFg.delete(path.join('/'));
    const next = setIn(state, path, withPickPart(explicit, part, val));
    const fgKey = key.replace(/bg$/, 'fg');
    const fgPath = pathOf(fgKey);
    if (part === 'light' && /^action\/[a-z]+\/default\/bg$/.test(key) && val !== 'transparent' && (getIn(state, fgPath) === undefined || autoFg.has(fgPath.join('/')))) {
      try {
        const t = buildTheme(next);
        if (t.contrast.some((f) => f.context === ctx && f.fg.endsWith(`/color/${fgKey}`) && f.bg.endsWith(`/color/${key}`))) {
          const fg = bestFg(t, ctx, key);
          const parent = fgPath.slice(0, -1);
          autoFg.add(fgPath.join('/'));
          set(parent, getIn(setIn(next, fgPath, fg), parent));
          setNote(`${fgKey} changed to ${fg} to keep 4.5:1 on the new background.`);
          return;
        }
      } catch { /* a bad value: set it as is and let the theme error show */ }
    }
    setNote('');
    set(path, withPickPart(explicit, part, val));
  };

  // Color picks show as tables. One cell maps one semantic token.
  const available = (key: string) => COLOR_TOKENS.includes(key) && (rowKeys.includes(key) || rowKeys.includes(baseOf(key)));
  const cell = (key: string, name: string) => {
    if (!COLOR_TOKENS.includes(key)) return null;
    if (!available(key)) return <span className="tt-default" title="Keeps its root pick">—</span>;
    const value = resolved(theme, mode, ctx, key);
    const path = pathOf(key);
    const explicit = getIn(state, path) as Pick | undefined;
    // The mode switch picks the layer: light edits the pick, dark edits its dark override.
    const failures = failsOf(key).filter((f) => f.mode === mode);
    const bad = failures.length > 0;
    const changed = (typeof explicit === 'object' ? explicit[mode] : mode === 'light' ? explicit : undefined) !== undefined;
    const title = `${name}: ${value}${changed ? ' (changed)' : ''}${bad ? ', fails contrast' : ''}`;
    const reset = () => { autoFg.delete(path.join('/')); set(path, withPickPart(explicit, mode, undefined)); };
    const libDefault = !(key in defaults) ? 'automatic' : ctx === 'default' ? defaults[key] : ctxDefaults[key] ?? 'root pick';
    return (
      <span className="tt-table__cell">
        <Pop title={name} open={open === key} onOpenChange={(o) => setOpen(o ? key : null)} content={
          <>
            {note && key.startsWith('action/') && <p className="tt-hint" role="status">{note}</p>}
            <PickEditor token={key} value={value} changed={changed} libDefault={libDefault} theme={theme} mode={mode} ctx={ctx}
              failures={failures} set={(val) => setPick(key, path, explicit, mode, val)} reset={reset} />
          </>
        }>
          <button type="button" id={`pick-${ctx}-${key}`} className={`tt-cell${bad ? ' tt-cell--bad' : changed ? ' tt-cell--set' : ''}`} title={title} aria-label={title}>
            <span className="tt-chip" style={{ background: pickColor(theme, mode, value) ?? undefined }} data-transparent={value === 'transparent' || undefined} />
          </button>
        </Pop>
        <Reset show={changed} onClick={reset} label={name} />
      </span>
    );
  };

  /** A property by variant table. Hidden when a brand context changes none of its tokens. */
  const table = (label: string, corner: string, columns: Axis, rows: Axis, keyOf: (column: string, row: string) => string, example?: React.ReactNode) => {
    if (!rows.some(([r]) => columns.some(([c]) => available(keyOf(c, r))))) return null;
    const ctxAttr = ctx === 'default' ? undefined : ctx;
    return (
      <>
      {example && <Live mode={mode} className="tt-table__preview"><div data-context={ctxAttr}>{example}</div></Live>}
      <div className="tt-table__scroll">
      <table className="tt-table" aria-label={label}>
        <thead>
          <tr><th scope="col">{corner}</th>{columns.map(([c, name]) => <th key={c} scope="col">{name}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([r, rowName]) => (
            <tr key={r}>
              <th scope="row">{rowName}</th>
              {columns.map(([c, columnName]) => (
                <td key={c}>{cell(keyOf(c, r), `${label} ${rowName.toLowerCase()}, ${columnName.toLowerCase()}`)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      </>
    );
  };

  const tables: Record<(typeof CATEGORIES)[number], () => React.ReactNode> = {
    action: () => PRIORITY.map((pr) => (
      <div key={pr}>
        <h4 className="tt-table__name">{pr}</h4>
        {table(pr, 'Property', ACTION_STATES, PROPS, (st, prop) => `action/${pr}/${st}/${prop}`, <Button variant={pr}>Label</Button>)}
      </div>
    )),
    field: () => table('field', 'Property', FIELD_STATES, [...PROPS, ['placeholder', 'Placeholder']], (st, prop) => `field/${st}/${prop}`,
      <TextInput placeholder="Field" />),
    surface: () => table('surface', 'Property', [...axis(LEVEL), ['hover', 'Hover']], [['bg', 'Background'], ['border', 'Border']],
      (level, prop) => `surface/${level}/${prop}`,
      <div className="tt-samples">{LEVEL.map((l) => <div key={l} className="tt-sample" style={{ background: v(`hds/sem/color/surface/${l}/bg`), borderColor: v(`hds/sem/color/surface/${l}/border`) }}>{l}</div>)}</div>),
    content: () => table('text', 'Property', [...axis(CONTENT_ROLE), ['link/hover', 'Link hover']], [['fg', 'Content']],
      (role, prop) => `content/${role}/${prop}`,
      <div className="tt-samples">{CONTENT_ROLE.map((r) => <span key={r} style={{ color: v(`hds/sem/color/content/${r}/fg`) }}>{r}</span>)}</div>),
    graphic: () => (
      <>
        {table('divider', 'Property', [['default', 'Default'], ['strong', 'Strong']], [['divider', 'Divider']], (st) => `graphic/divider/${st}`)}
        {ctx === 'default' && <DataViz mode={mode} />}
        {table('chart', 'Scale', Array.from({ length: SEQUENTIAL }, (_, i) => [`${i + 1}`, `${i + 1}`] as const),
          [['categorical', 'Categorical'], ['sequential', 'Sequential'], ['diverging', 'Diverging']], (n, kind) => `graphic/${kind}/${n}`)}
      </>
    ),
    feedback: () => table('feedback', 'Property', axis(SENTIMENT), [...PROPS, ['icon', 'Icon']], (s, prop) => `feedback/${s}/${prop}`,
      <div className="tt-samples">{SENTIMENT.map((x) => <Alert key={x} sentiment={x}>{x}</Alert>)}</div>),
    focus: () => table('focus', 'Property', [['ring', 'Ring']], [['focus', 'Focus']], () => 'focus/ring'),
    overlay: () => ctx === 'default' && (
      <>
        <Slider label="Scrim opacity" value={d.overlay.opacity} def={defaultDrivers.overlay.opacity} min={0} max={1} step={0.05}
          onChange={(x) => set(['overlay', 'opacity'], x)} />
        <Live mode={mode}><div className="tt-scrim"><div style={{ background: v('hds/sem/color/overlay/scrim') }} /></div></Live>
      </>
    ),
  };

  return (
    <>
      <div className="tt-steps" role="group" aria-label="Context">
        {(['default', 'on-primary', 'on-secondary'] as const).map((c) => (
          <button key={c} type="button" aria-pressed={ctx === c} onClick={() => { setCtx(c); setOpen(null); }}>
            {c === 'default' ? 'root' : c}
          </button>
        ))}
      </div>
      <ModeSwitch mode={mode} setMode={setMode} fails={fails} />
      {ctx !== 'default' && <p className="tt-hint">A brand context changes only these tokens (token spec 6.3). Every other token keeps its root pick.</p>}

      {CATEGORIES.map((cat) => {
        const count = theme.contrast.filter((f) => f.context === ctx && (f.fg.includes(`/color/${cat}/`) || f.bg.includes(`/color/${cat}/`))).length;
        if (cat === 'overlay' ? ctx !== 'default' : !COLOR_TOKENS.some((k) => k.startsWith(`${cat}/`) && available(k))) return null;
        return (
          <section key={cat} className="tt-cat">
            <h3>{cat}{count > 0 && <span className="tt-badge tt-bad">{count} failing</span>}</h3>
            {cat === 'action' && note && <p className="tt-hint" role="status">{note}</p>}
            {tables[cat]()}
          </section>
        );
      })}

      {ctx === 'default' && (
        <section className="tt-cat">
          <h3>States, mode, sections</h3>
          <Slider label="Hover offset (stops)" value={d.states.step.hover} def={defaultDrivers.states.step.hover} min={1} max={4} step={1}
            onChange={(x) => set(['states', 'step', 'hover'], x)} />
          <Slider label="Active offset (stops)" value={d.states.step.active} def={defaultDrivers.states.step.active} min={1} max={5} step={1}
            onChange={(x) => set(['states', 'step', 'active'], x)} />
          <Steps label="Page mode" options={['light', 'dark', 'system'] as const} value={d.mode} def={defaultDrivers.mode}
            onChange={(x) => set(['mode'], x)} />
          <Sections {...p} />
        </section>
      )}
    </>
  );
}

function PickEditor({ token, value, changed, libDefault, theme, mode, ctx, failures, set, reset }: {
  token: string; value: string; changed: boolean; libDefault: string; theme: Theme; mode: 'light' | 'dark'; ctx: Ctx;
  failures: Theme['contrast']; set: (v: string) => void; reset: () => void;
}) {
  const transparent = /\/(bg|border)$/.test(token) && !token.startsWith('content/');
  return (
    <>
      <div className="tt-pick__head">
        <span className="tt-value">{value}</span>
        <span className="tt-default">{mode === 'dark' ? (changed ? 'dark override' : 'follows light') : libDefault === 'automatic' ? libDefault : `default ${libDefault}`}</span>
        <Reset show={changed} onClick={reset} label={token} />
      </div>
      {failures.length > 0 && (
        <p className="tt-error">
          {failures.slice(0, 3).map((f) => `${short(f.fg)} on ${short(f.bg)} ${f.ratio}:1 (needs ${f.min}:1)`).join(' · ')}
          {failures.length > 3 && ` · +${failures.length - 3} more`}. Fix: pick a passing value.
        </p>
      )}
      <SwatchGrid
        theme={theme} mode={mode} label={`${token} ${mode} pick`} transparent={transparent} slots={DATAVIZ.test(token)}
        scales={token.startsWith('feedback/') ? [token.split('/')[1]] : undefined}
        value={theme.colors[mode][ctx][token] ?? value}
        // Each mode checks only itself; a dark failure from a light pick shows in the contrast report.
        fails={(cand) => pairFailure(theme, token, cand, [mode], ctx)}
        onPick={set}
      />
    </>
  );
}
const short = (t: string) => t.replace('hds/sem/color/', '');

function DataViz({ mode }: { mode: 'light' | 'dark' }) {
  const strip = (kind: string, n: number) => (
    <div className="tt-strip" aria-label={`${kind} palette`}>
      {Array.from({ length: n }, (_, i) => <span key={i} style={{ background: v(`hds/sem/color/graphic/${kind}/${i + 1}`) }} title={`${kind}/${i + 1}`} />)}
    </div>
  );
  const bars = [62, 45, 80, 33, 58, 71, 40, 52];
  return (
    <Live mode={mode} className="tt-dataviz">
      {strip('categorical', 8)}
      {strip('sequential', 9)}
      {strip('diverging', 9)}
      <svg viewBox="0 0 160 60" className="tt-chart" role="img" aria-label="Sample bar chart">
        {bars.map((b, i) => <rect key={i} x={4 + i * 19.5} y={58 - b * 0.7} width={15} height={b * 0.7} fill={v(`hds/sem/color/graphic/categorical/${i + 1}`)} />)}
      </svg>
    </Live>
  );
}

function Sections({ d, set }: StepProps) {
  const [name, setName] = useState('');
  const valid = /^[a-z0-9-]+$/.test(name) && !(name in d.sections);
  const targets = ['light', 'dark', 'on-primary', 'on-secondary'] as const;
  return (
    <div className="tt-control">
      <div className="tt-control__head"><span>Sections</span></div>
      <p className="tt-hint">Page code writes <code>data-section="name"</code>. The section renders in the mapped mode or brand context.</p>
      {Object.entries(d.sections).map(([n, t]) => (
        <div key={n} className="tt-section">
          <code>{n}</code>
          <select value={t} aria-label={`Section ${n} target`} onChange={(e) => set(['sections', n], e.target.value)}>
            {targets.map((x) => <option key={x}>{x}</option>)}
          </select>
          {n in defaultDrivers.sections
            ? <Reset show={t !== defaultDrivers.sections[n]} onClick={() => set(['sections', n], undefined)} label={`section ${n}`} />
            : <button type="button" className="tt-link" onClick={() => set(['sections', n], undefined)}>remove</button>}
        </div>
      ))}
      <form className="tt-section" onSubmit={(e) => { e.preventDefault(); if (valid) { set(['sections', name], 'dark'); setName(''); } }}>
        <input className="tt-input" placeholder="footer" value={name} onChange={(e) => setName(e.target.value.trim())} aria-label="New section name" />
        <button type="submit" disabled={!valid}>Add section</button>
      </form>
    </div>
  );
}

// ---------- Step 3: Typography ----------

const RATIOS: [number, string][] = [[1.067, 'minor second'], [1.125, 'major second'], [1.2, 'minor third'], [1.25, 'major third'],
  [1.333, 'perfect fourth'], [1.414, 'augmented fourth'], [1.5, 'perfect fifth'], [1.618, 'golden']];
const PROP_OPTIONS: Record<string, readonly (string | number)[]> = {
  family: ['heading', 'body', 'mono'],
  weight: ['regular', 'medium', 'semibold', 'bold'],
  leading: ['tight', 'snug', 'normal', 'relaxed'],
  tracking: ['tight', 'normal', 'wide'],
  size: [1, 2, 3, 4, 5, 6, 7, 8, 9],
};

export function Typography({ state, d, theme, set, mode }: StepProps) {
  const def = defaultDrivers.typography;
  const fam = (k: 'heading' | 'body' | 'mono') => (
    <TextField key={k} label={`${k} font stack`} value={d.typography.family[k]} def={def.family[k]}
      onChange={(x) => set(['typography', 'family', k], x)} />
  );
  // Resolved step of one text style token, read back from the semantic token template.
  // Leading has no role token (one per size, in rem), so it reads the driver value.
  const step = (name: string) => {
    const [role, prop] = name.split('/') as [(typeof TEXT_ROLE)[number], string];
    if (prop === 'leading') return d.typography.styles[role]?.leading ?? TEXT_STYLES[role].leading;
    return theme.other[`hds/sem/typography/${name}`].replace(/[{}]/g, '').split('/').pop()!;
  };
  const pick = (role: string, label: string, name: string, path: string[], numeric: boolean) => {
    const full = ['typography', 'styles', role, ...path];
    return (
      <label key={label}>
        {label}
        <select value={step(name)} onChange={(e) => set(full, numeric ? Number(e.target.value) : e.target.value)}>
          {PROP_OPTIONS[numeric ? 'size' : path[0]].map((o) => <option key={o} value={String(o)}>{o}</option>)}
        </select>
        <Reset show={getIn(state, full) !== undefined} onClick={() => set(full, undefined)} label={`${role} ${label}`} />
      </label>
    );
  };
  return (
    <>
      <p className="tt-hint">Type a Google Fonts family first in a stack, for example <code>"Inter", system-ui, sans-serif</code>. The preview loads it. The client app loads its own fonts.</p>
      {fam('heading')}{fam('body')}{fam('mono')}
      <Slider label="Base size (px)" value={d.typography.baseSize} def={def.baseSize} min={12} max={22} step={1}
        onChange={(x) => set(['typography', 'baseSize'], x)} />
      <Steps label="Scale ratio" options={RATIOS.map(([r]) => r)} value={d.typography.ratio} def={def.ratio}
        onChange={(x) => set(['typography', 'ratio'], x)} render={(r) => <>{r}<small> {RATIOS.find(([x]) => x === r)![1]}</small></>} />
      <Live mode={mode} className="tt-scale">
        {Array.from({ length: 9 }, (_, i) => (
          <div key={i}><small>{i + 1}</small><span style={{ fontSize: v(`hds/prim/typography/scale/${i + 1}`), fontFamily: v('hds/prim/typography/family/body') }}>Aa</span></div>
        ))}
      </Live>

      <h3>Text styles</h3>
      <p className="tt-hint">Each role has one family, weight, leading, and tracking. The font size changes between sm, md, and lg. Each line height snaps to the 4px grid.</p>
      <div className="tt-styles">
        {TEXT_ROLE.map((role) => {
          const t = `hds/sem/typography/${role}`;
          return (
            <div key={role} className="tt-style">
              <Live mode={mode}>
                {TEXT_SIZE.map((size) => (
                  <span key={size} style={{ display: 'block', fontFamily: v(`${t}/family`), fontSize: v(`${t}/size/${size}`), fontWeight: v(`${t}/weight`) as never, lineHeight: v(`${t}/leading/${size}`), letterSpacing: v(`${t}/tracking`) }}>
                    {role} {size}: The quick brown fox
                  </span>
                ))}
              </Live>
              <div className="tt-style__picks">
                {[...TEXT_PROP, 'leading'].map((prop) => pick(role, prop, `${role}/${prop}`, [prop], false))}
                {TEXT_SIZE.map((size) => pick(role, `size ${size}`, `${role}/size/${size}`, ['size', size], true))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function TextField({ label, value, def, onChange }: { label: string; value: string; def: string; onChange: (v: string | undefined) => void }) {
  const [text, setText] = useState(value);
  return (
    <div className="tt-control">
      <div className="tt-control__head">
        <label>{label}</label>
        <Reset show={value !== def} onClick={() => { setText(def); onChange(undefined); }} label={label} />
      </div>
      <input className="tt-input" value={text} spellCheck={false} aria-label={label}
        onChange={(e) => setText(e.target.value)} onBlur={() => onChange(text.trim() || undefined)}
        onKeyDown={(e) => e.key === 'Enter' && onChange(text.trim() || undefined)} />
    </div>
  );
}

// ---------- Steps 5-8: Measure, Radius, Border, Elevation ----------

export function Measure({ d, set, mode }: StepProps) {
  return (
    <>
      <Steps label="Density" options={DENSITY} value={d.density} def={defaultDrivers.density} onChange={(x) => set(['density'], x)} />
      <p className="tt-hint">Page default. Compact moves every space and control height one step down the scale. Comfortable moves them one step up. <code>data-density</code> sets it for one area.</p>
      <Slider label="Content width" value={d.layout.contentWidth} def={defaultDrivers.layout.contentWidth} min={960} max={1600} step={16}
        onChange={(x) => set(['layout', 'contentWidth'], x)} hint="Maximum width of page content, in px. The theme emits it in rem. Density does not change it." />
      <Slider label="Narrow content width" value={d.layout.contentWidthNarrow} def={defaultDrivers.layout.contentWidthNarrow} min={480} max={960} step={16}
        onChange={(x) => set(['layout', 'contentWidthNarrow'], x)} hint="Maximum width for reading text, in px. Never wider than the content width." />
      <Live mode={mode} className="tt-measure">
        {SPACE.map((s) => (
          <div key={s}><small>space/{s}</small><span style={{ width: v(`hds/sem/measure/space/${s}`) }} /></div>
        ))}
        <div className="tt-row">
          {DENSITY.map((x) => <Button key={x} data-density={x}>{x}</Button>)}
          <TextInput placeholder="Field" />
        </div>
      </Live>
    </>
  );
}

const RADIUS_STEPS: RadiusStep[] = ['none', '050', '100', '200', '300', '400', '600', 'round'];
const BORDER_STEPS: BorderStep[] = ['none', '025', '050', '100'];

export function Radius({ d, set, mode }: StepProps) {
  return (
    <>
      {SHAPE_ROLE.map((r) => (
        <Steps key={r} label={r} options={RADIUS_STEPS} value={d.radius[r]} def={defaultDrivers.radius[r]}
          onChange={(x) => set(['radius', r], x)}
          render={(o) => <><span className="tt-shape" style={{ borderRadius: v(`hds/prim/radius/${o}`) }} />{o}</>} />
      ))}
      <Live mode={mode} className="tt-row">
        {SHAPE_ROLE.map((r) => <div key={r} className="tt-sample" style={{ borderRadius: v(`hds/sem/radius/${r}`) }}>{r}</div>)}
      </Live>
    </>
  );
}

export function Border({ d, set, mode }: StepProps) {
  return (
    <>
      {BORDER_ROLE.map((r) => (
        <Steps key={r} label={r} options={BORDER_STEPS} value={d.border[r]} def={defaultDrivers.border[r]} onChange={(x) => set(['border', r], x)} />
      ))}
      <Live mode={mode} className="tt-row">
        {BORDER_ROLE.map((r) => (
          <div key={r} className="tt-sample" style={{ borderWidth: v(`hds/sem/border/${r}`), borderStyle: 'solid' }}>{r}</div>
        ))}
      </Live>
    </>
  );
}

export function Elevation({ d, set, mode }: StepProps) {
  return (
    <>
      <Slider label="Shadow strength" value={d.shadow.strength} def={defaultDrivers.shadow.strength} min={0} max={2} step={0.25}
        onChange={(x) => set(['shadow', 'strength'], x)} hint="0 is flat: no shadows." />
      <Slider label="Shadow softness" value={d.shadow.softness} def={defaultDrivers.shadow.softness} min={0} max={2} step={0.25}
        onChange={(x) => set(['shadow', 'softness'], x)} hint="Multiplies the blur. 0 is a hard edge." />
      <Live mode={mode} className="tt-row tt-elevation">
        {ELEVATION.map((lv) => (
          <div key={lv} className="tt-sample" style={{ boxShadow: v(`hds/sem/elevation/${lv}`), background: v(`hds/sem/color/surface/${lv}/bg`) }}>{lv}</div>
        ))}
      </Live>
    </>
  );
}

export function Motion({ d, set, mode }: StepProps) {
  const [run, setRun] = useState(0);
  return (
    <>
      <Slider label="Motion duration" value={d.motion.duration} def={defaultDrivers.motion.duration} min={0} max={2} step={0.25}
        onChange={(x) => set(['motion', 'duration'], x)} hint="Multiplies every animation length. 0 turns motion off." />
      <button type="button" className="tt-link" onClick={() => setRun((n) => n + 1)}>Replay</button>
      <Live mode={mode} className="tt-row">
        {['enter', 'control', 'container'].map((role) => (
          <div key={`${role}-${run}`} className="tt-sample" style={{
            animation: `tt-motion ${v(`hds/sem/motion/${role}/duration`)} ${v(`hds/sem/motion/${role}/easing`)} both`,
          }}>{role}</div>
        ))}
      </Live>
    </>
  );
}
