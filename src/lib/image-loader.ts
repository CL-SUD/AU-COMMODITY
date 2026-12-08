/**
 * next/image loader for the static export.
 *
 * Points each srcset entry at a pre-sized WebP copy written by
 * scripts/size-images.mjs, so a phone fetches the 640px copy instead of the
 * full-size photo. Anything that isn't a photo under /images/ is returned
 * untouched.
 */

// Keep in step with WIDTHS in scripts/size-images.mjs.
const WIDTHS = [640, 1080, 1600];

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const match = src.match(/^(.*\/images\/)([^/]+)\.(jpe?g|png)$/i);
  if (!match) return src;

  const [, dir, name] = match;
  const size = WIDTHS.find((w) => w >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `${dir}sized/${name}-${size}.webp`;
}
