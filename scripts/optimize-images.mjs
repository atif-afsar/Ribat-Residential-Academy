// Converts raw images in assets-src/images/ into fast, mobile-friendly WebP files
// in public/images/:  <name>.webp (max 1600px wide) and <name>-800.webp (800px wide).
// Usage: put e.g. hero-campus.png into assets-src/images/, then run `npm run images`.
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('assets-src/images');
const OUT = path.resolve('public/images');
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff']);

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC).catch(() => [])).filter((f) => EXT.has(path.extname(f).toLowerCase()));

if (!files.length) {
  console.log(`No images found in ${SRC}`);
  process.exit(0);
}

for (const file of files) {
  const base = path.parse(file).name;
  const input = path.join(SRC, file);
  const variants = [
    { suffix: '', width: 1600, quality: 74 },
    { suffix: '-800', width: 800, quality: 70 },
  ];
  for (const v of variants) {
    const out = path.join(OUT, `${base}${v.suffix}.webp`);
    await sharp(input)
      .rotate()
      .resize({ width: v.width, withoutEnlargement: true })
      .webp({ quality: v.quality, effort: 5 })
      .toFile(out);
    const kb = ((await stat(out)).size / 1024).toFixed(0);
    console.log(`✓ ${path.relative(process.cwd(), out)}  ${kb} KB`);
  }
}
