// Writes make-kit/guidelines/components/*.md from docs/api/*.md. Run: node scripts/make-kit.js
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const out = 'make-kit/guidelines/components';
const rename = { 'number-field': 'number-input', 'otp-field': 'otp-input' };
const skip = ['index', 'carousel']; // carousel has a spec and an API doc but no code yet

const exported = [...readFileSync('src/index.ts', 'utf8').matchAll(/^export \{([^}]*)\}/gm)]
  .flatMap((m) => m[1].split(',').map((n) => n.trim()))
  .filter((n) => n && !n.startsWith('type '));

const section = (md, name) => md.match(new RegExp(`^## ${name}\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm'))?.[1].trim();

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const file of readdirSync('docs/api')) {
  const name = file.replace('.md', '');
  if (skip.includes(name)) continue;
  const md = readFileSync(`docs/api/${file}`, 'utf8');
  const examples = section(md, 'Examples').match(/```tsx\n[\s\S]*?```/g);
  const code = examples.slice(0, name === 'toast' ? 2 : 1).join('\n\n');
  const used = exported.filter((n) => new RegExp(`<${n}\\b|(?<![.\\w])${n}[.(]`).test(code));
  const props = [section(md, 'Variants'), section(md, 'Props')].filter(Boolean).join('\n\n');
  writeFileSync(`${out}/${rename[name] ?? name}.md`, `${md.split('\n')[0]}

\`import { ${used.join(', ')} } from 'handy-ds';\`

## When to use, when not to

${section(md, 'Usage')}

## Props

${props}

## Example

${code}
`);
}
