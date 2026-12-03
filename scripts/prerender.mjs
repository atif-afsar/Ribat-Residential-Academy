/**
 * Prerender (static site generation) for SEO.
 *
 * Runs after `vite build` + `vite build --ssr`: renders <App /> to HTML and
 * places it inside <div id="root"> in dist/index.html, so search engines,
 * social previews and AI crawlers receive the full page text without
 * executing JavaScript. The browser still mounts React normally on top.
 */
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const appHtml = render();

const indexPath = path.join(dist, 'index.html');
const template = await readFile(indexPath, 'utf8');
const region = /<!--ssr-start-->[\s\S]*?<!--ssr-end-->/;
if (!region.test(template)) throw new Error('prerender: <!--ssr-start--> … <!--ssr-end--> not found in dist/index.html');

// function replacer: keeps any "$" in the page text literal
await writeFile(indexPath, template.replace(region, () => appHtml));
await rm(ssrDir, { recursive: true, force: true });

console.log(`prerender: wrote ${(appHtml.length / 1024).toFixed(0)} kB of HTML into dist/index.html`);
