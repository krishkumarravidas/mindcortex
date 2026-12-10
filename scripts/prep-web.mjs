// Copies the page and its local JSZip into build/web, the folder Tauri embeds.
// Only these files go into the app, not the whole project or node_modules.
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'build', 'web');
// [source in project, destination in build/web]. Tauri refuses to embed a
// folder named node_modules, so JSZip goes to vendor/ (where index.html loads it from).
const files = [
  ['index.html', 'index.html'],
  ['node_modules/jszip/dist/jszip.min.js', 'vendor/jszip.min.js'],
];

rmSync(out, { recursive: true, force: true });
for (const [src, dst] of files) {
  const dest = join(out, dst);
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(join(root, src), dest);
}
console.log('prep-web: copied ' + files.map(f => f[1]).join(', ') + ' to build/web');
