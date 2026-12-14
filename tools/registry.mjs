// Stage shadcn registry items with checked-in standalone file contents.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SPEC } from './spec.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(process.argv[2] || 'dist/r');
const registry = JSON.parse(readFileSync(resolve(root, 'registry.json'), 'utf8'));
const license = readFileSync(resolve(root, 'LICENSE'), 'utf8');
const remaining = new Set(SPEC.map(({ id }) => id));
mkdirSync(out, { recursive: true });
for (const item of registry.items) {
  if (!remaining.delete(item.name) || !/^[a-z]+(?:-[a-z]+)*$/.test(item.name) || item.type !== 'registry:file' || item.files.length !== 1) {
    throw new Error('Unexpected registry item structure');
  }
  const file = item.files[0];
  const script = `${item.name}/${item.name}.js`;
  if (file.path !== script || file.type !== 'registry:file' || file.target !== `~/public/iridesce-ui/${item.name}.js`) {
    throw new Error(`Unexpected destination for ${item.name}`);
  }
  const content = readFileSync(resolve(root, script), 'utf8');
  writeFileSync(resolve(out, `${item.name}.json`), JSON.stringify({
    ...item,
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    files: [{ ...file, content }, { path: 'LICENSE', target: '~/public/iridesce-ui/LICENSE', type: 'registry:file', content: license }],
  }, null, 2) + '\n');
}
if (remaining.size) throw new Error(`Missing registry items: ${[...remaining].join(', ')}`);
