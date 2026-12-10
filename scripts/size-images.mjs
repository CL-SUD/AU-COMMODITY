// Writes compressed, pre-sized WebP copies of every photo in public/images
// to public/images/sized/<name>-<width>.webp, and re-compresses the JPEG
// original as a fallback. The static export serves these through
// src/lib/image-loader.ts, so phones download the 640px copy rather than the
// full-size original. Run after adding or replacing a photo:
//
//   npm run images
//
// Keep WIDTHS in step with src/lib/image-loader.ts.
import { readdir, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [640, 1080, 1600];
const SRC = path.resolve("public/images");
const OUT = path.join(SRC, "sized");

await mkdir(OUT, { recursive: true });

const kb = (n) => `${Math.round(n / 1024)}KB`;

for (const file of await readdir(SRC)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const input = path.join(SRC, file);
  const inputBuf = await readFile(input);
  const name = path.parse(file).name;
  const { width: original } = await sharp(inputBuf).metadata();

  for (const width of WIDTHS) {
    const out = path.join(OUT, `${name}-${width}.webp`);
    // Never upscale: a copy wider than the original is just the original.
    await sharp(inputBuf)
      .resize({ width: Math.min(width, original), withoutEnlargement: true })
      .webp({ quality: 68, effort: 6 })
      .toFile(out);
    console.log(`${file} -> sized/${name}-${width}.webp ${kb((await stat(out)).size)}`);
  }

  // Re-compress the original in place (used by non-export builds).
  if (/\.jpe?g$/i.test(file)) {
    const before = inputBuf.length;
    const buf = await sharp(inputBuf).jpeg({ quality: 78, mozjpeg: true }).toBuffer();
    if (buf.length < before) {
      await writeFile(input, buf);
      console.log(`${file} recompressed ${kb(before)} -> ${kb(buf.length)}`);
    }
  }
}
