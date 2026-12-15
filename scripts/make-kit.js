// Writes the Make kit component files from docs/api and the composition files from docs/compositions.
// Run: node scripts/make-kit.js
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const out = 'make-kit/guidelines/components';
const rename = { 'number-field': 'number-input', 'otp-field': 'otp-input' };
const skip = ['index'];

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

// Compositions: docs/compositions/*.mdx, with each <Example name="x" /> replaced by the source of examples/x.tsx.
const comp = 'make-kit/guidelines/composition';
rmSync(comp, { recursive: true, force: true });
mkdirSync(comp, { recursive: true });
const pages = readdirSync('docs/compositions')
  .filter((f) => f.endsWith('.mdx'))
  .map((file) => {
    const [, frontmatter, body] = readFileSync(`docs/compositions/${file}`, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const text = body
      .replace(/^import .*\n/gm, '')
      .replace(/<Example name="([^"]+)" \/>/g, (_, name) => `\`\`\`tsx\n${readFileSync(`docs/compositions/examples/${name}.tsx`, 'utf8')}\`\`\``);
    writeFileSync(`${comp}/${file.replace('.mdx', '.md')}`, `${text.trim()}\n`);
    return {
      slug: file.replace('.mdx', ''),
      order: Number(frontmatter.match(/^order: (\d+)/m)[1]),
      when: frontmatter.match(/^when: '(.*)'/m)[1],
    };
  })
  .sort((a, b) => a.order - b.order);

writeFileSync('make-kit/guidelines/composition.md', `# Composition

Build pages from these parts. Each file below is one pattern.

| Pattern | File |
|---|---|
${pages.map((p) => `| ${p.when} | [composition/${p.slug}.md](composition/${p.slug}.md) |`).join('\n')}
`);
