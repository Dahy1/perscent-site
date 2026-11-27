// Builds the served index.html (minified) from src/index.html.
// Usage: node build.mjs   (needs: npm i -D html-minifier-terser)
import { readFile, writeFile } from 'node:fs/promises';
import { minify } from 'html-minifier-terser';

const src = await readFile(new URL('./src/index.html', import.meta.url), 'utf8');
const out = await minify(src, {
  collapseWhitespace: true,
  conservativeCollapse: true,
  removeComments: true,
  minifyCSS: { level: 2 },
  minifyJS: { compress: { passes: 2 }, mangle: true, format: { comments: false } },
  decodeEntities: true,
  removeRedundantAttributes: true,
  removeScriptTypeAttributes: true,
  sortAttributes: true,
  sortClassName: false,
});
await writeFile(new URL('./index.html', import.meta.url), out);
console.log(`index.html: ${(src.length / 1024).toFixed(1)} KB -> ${(out.length / 1024).toFixed(1)} KB`);
