import type { ComponentType } from 'react';

// Live composition examples. scripts/make-kit.js writes the same source into the Make kit.
const demos = import.meta.glob('../../docs/compositions/examples/*.tsx', { eager: true, import: 'default' }) as Record<string, ComponentType>;
const sources = import.meta.glob('../../docs/compositions/examples/*.tsx', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;

export function Example({ name }: { name: string }) {
  const file = `../../docs/compositions/examples/${name}.tsx`;
  const Demo = demos[file];
  return (
    <>
      <div data-example={name}>
        <Demo />
      </div>
      <pre>
        <code>{sources[file]}</code>
      </pre>
    </>
  );
}
