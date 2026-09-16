import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const sourceDir = path.join(root, 'source');
const templatePath = path.join(sourceDir, 'index.html');
let html = fs.readFileSync(templatePath, 'utf8');

const cssPattern = /<link\s+rel="stylesheet"\s+href="\.\/([^\"]+\.css)">/g;
html = html.replace(cssPattern, (_match, rel) => {
  const full = path.join(sourceDir, rel);
  if (!fs.existsSync(full)) throw new Error(`Missing CSS: ${rel}`);
  const css = fs.readFileSync(full, 'utf8');
  if (/<\/style/i.test(css)) throw new Error(`Unsafe </style> sequence in ${rel}`);
  return `<style data-source="${rel}">\n${css}\n</style>`;
});

const jsPattern = /<script\s+src="\.\/([^\"]+\.js)"><\/script>/g;
html = html.replace(jsPattern, (_match, rel) => {
  const full = path.join(sourceDir, rel);
  if (!fs.existsSync(full)) throw new Error(`Missing JS: ${rel}`);
  const js = fs.readFileSync(full, 'utf8');
  if (/<\/script/i.test(js)) throw new Error(`Unsafe </script> sequence in ${rel}`);
  return `<script data-source="${rel}">\n${js}\n</script>`;
});

// Guard: no local stylesheet/script references should remain in the generated standalone build.
const leftover = html.match(/(?:href|src)="\.\/(?:css|js)\//g);
if (leftover) throw new Error(`Standalone build still has ${leftover.length} local asset reference(s)`);

const out = path.join(root, 'index.html');
fs.writeFileSync(out, html, 'utf8');
console.log(`Built ${out}`);
console.log(`Bytes: ${Buffer.byteLength(html, 'utf8')}`);
