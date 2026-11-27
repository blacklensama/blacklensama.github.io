import { build } from 'esbuild';
import { mkdir, copyFile } from 'node:fs/promises';
import sharp from 'sharp';

await mkdir('static/vendor', { recursive: true });
await build({
  entryPoints: ['assets/js/enhancements.js'],
  outdir: 'static/vendor',
  bundle: true,
  splitting: true,
  format: 'esm',
  target: ['es2022'],
  minify: true,
  legalComments: 'linked',
  loader: { '.woff2': 'file', '.woff': 'file', '.ttf': 'file' },
  assetNames: 'fonts/[name]-[hash]',
  chunkNames: 'chunks/[name]-[hash]',
  logLevel: 'warning',
});
// Retain upstream license notices alongside the self-hosted bundles.
await copyFile('node_modules/katex/LICENSE', 'static/vendor/katex-LICENSE.txt');
await copyFile('node_modules/mermaid/LICENSE', 'static/vendor/mermaid-LICENSE.txt');
await mkdir('static/images', { recursive: true });
for (const size of [16, 32, 180]) {
  await sharp('static/favicon.svg').resize(size, size).png().toFile(size === 180 ? 'static/apple-touch-icon.png' : `static/favicon-${size}x${size}.png`);
}
const social = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#1d1e20"/>
<path d="m144 112-28 28 28 28m48-56 28 28-28 28m-16-66-16 76" fill="none" stroke="#a3b8d0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<text x="100" y="320" fill="#fafafa" font-family="sans-serif" font-size="88" font-weight="700">blacklensama</text>
<text x="105" y="400" fill="#b5b5ba" font-family="sans-serif" font-size="36">Code, systems, and ideas.</text>
<path d="M105 477h990" stroke="#45464b" stroke-width="2"/>
<text x="105" y="535" fill="#b5b5ba" font-family="sans-serif" font-size="26">blacklensama.github.io</text>
</svg>`;
await sharp(Buffer.from(social)).png().toFile('static/images/og.png');
console.log('Built self-hosted Mermaid and KaTeX assets.');
