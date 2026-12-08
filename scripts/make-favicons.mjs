// Renders public/icon.svg into public/favicon.ico (16, 32 and 48px) and
// public/apple-icon.png (180px, for iPhone home screens). All three are
// linked from the metadata in src/app/layout.tsx. Run after changing
// icon.svg:
//
//   npm run favicons
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const svg = await readFile("public/icon.svg");
const png = (size) => sharp(svg, { density: 72 * (size / 32) * 4 }).resize(size, size).png().toBuffer();

// Apple touch icons are shown without transparency, on a solid square.
await writeFile("public/apple-icon.png", await png(180));

// An .ico file is a small header and directory followed by PNG images.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(images.length, 4);
let offset = 6 + 16 * images.length;
const entries = images.map((img, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sizes[i] % 256, 0); // width
  e.writeUInt8(sizes[i] % 256, 1); // height
  e.writeUInt8(0, 2); // palette
  e.writeUInt8(0, 3); // reserved
  e.writeUInt16LE(1, 4); // colour planes
  e.writeUInt16LE(32, 6); // bits per pixel
  e.writeUInt32LE(img.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += img.length;
  return e;
});
await writeFile("public/favicon.ico", Buffer.concat([header, ...entries, ...images]));
console.log("Wrote public/favicon.ico and public/apple-icon.png");
