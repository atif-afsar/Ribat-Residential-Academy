/**
 * Prerender (static site generation) for SEO.
 *
 * Runs after `vite build` + `vite build --ssr`: renders <App /> to HTML and
 * places it inside <div id="root"> in dist/index.html, so search engines,
 * social previews and AI crawlers receive the full page text without
 * executing JavaScript. The browser still mounts React normally on top.
 */
import { readFile, writeFile, rm, mkdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, renderLandings } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const appHtml = render();

const indexPath = path.join(dist, 'index.html');
const template = await readFile(indexPath, 'utf8');
const region = /<!--ssr-start-->[\s\S]*?<!--ssr-end-->/;
if (!region.test(template)) throw new Error('prerender: <!--ssr-start--> … <!--ssr-end--> not found in dist/index.html');

// function replacer: keeps any "$" in the page text literal
await writeFile(indexPath, template.replace(region, () => appHtml));
console.log(`prerender: wrote ${(appHtml.length / 1024).toFixed(0)} kB of HTML into dist/index.html`);

/* ------------------------------------------------ keyword landing pages */
// Reuse the built stylesheet + shared head tags (fonts, favicons) from the home page.
const pick = (re) => (template.match(re) || []).join('\n    ');
const cssLinks = pick(/<link rel="stylesheet"[^>]*href="\/assets\/[^"]+\.css"[^>]*>/g);
if (!cssLinks) throw new Error('prerender: built stylesheet link not found in dist/index.html');
const sharedHead = [
  '<meta charset="UTF-8" />',
  '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
  '<meta name="theme-color" content="#0B3D2A" />',
  '<meta name="geo.region" content="IN-UP" />',
  '<meta name="geo.placename" content="Aligarh" />',
  pick(/<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*>/g),
  pick(/<link rel="preconnect"[^>]*>/g),
  pick(/<link\s+href="https:\/\/fonts\.googleapis\.com[^>]*>/g),
  cssLinks,
].join('\n    ');

const landings = renderLandings();
for (const { slug, head, html } of landings) {
  const doc = `<!doctype html>
<html lang="en-IN">
  <head>
    ${sharedHead}
    ${head}
  </head>
  <body>
    ${html}
  </body>
</html>
`;
  const dir = path.join(dist, slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), doc);
}
console.log(`prerender: wrote ${landings.length} landing pages`);

/* ------------------------------------------------------------- sitemap */
const today = new Date().toISOString().slice(0, 10);
const sitemapPath = path.join(dist, 'sitemap.xml');
let sitemap = await readFile(sitemapPath, 'utf8');
sitemap = sitemap.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${today}</lastmod>`);
const landingUrls = landings
  .map(
    ({ slug }) => `  <url>
    <loc>https://ribatresidentialacademy.com/${slug}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
    <image:image><image:loc>https://ribatresidentialacademy.com/images/seo/${slug}-16x9.jpg</image:loc></image:image>
    <image:image><image:loc>https://ribatresidentialacademy.com/images/seo/${slug}-1x1.jpg</image:loc></image:image>
  </url>`
  )
  .join('\n');
await writeFile(sitemapPath, sitemap.replace('</urlset>', `${landingUrls}\n</urlset>`));
console.log('prerender: sitemap.xml updated');

await rm(ssrDir, { recursive: true, force: true });
