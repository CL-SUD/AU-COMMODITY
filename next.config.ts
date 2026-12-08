import type { NextConfig } from "next";

/**
 * Two build modes, matching flipwiredesign.
 *
 * Default: server build with next/image optimisation (Vercel, `npm start`).
 *
 * `STATIC_EXPORT=1 npm run build` emits a fully static site to `out/` for
 * GitHub Pages. A static host can't resize images on request, so photos are
 * pre-sized by `npm run images` and served through a custom loader.
 *
 * `BASE_PATH`: set when the site is served from a subdirectory, as on a
 * GitHub Pages project site (`/AU-COMMODITY`). Leave unset for a root domain.
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";

// GitHub Pages reports "/" once a custom domain serves the site from the
// root. Next rejects a basePath of "/", so normalise it away.
const rawBasePath = process.env.BASE_PATH ?? "";
const basePath = rawBasePath === "/" ? "" : rawBasePath.replace(/\/$/, "");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  ...(isStaticExport ? { output: "export" as const, trailingSlash: true } : {}),
  images: {
    ...(isStaticExport
      ? {
          loader: "custom" as const,
          loaderFile: "./src/lib/image-loader.ts",
          // Match the copies written by scripts/size-images.mjs.
          deviceSizes: [640, 1080, 1600],
          imageSizes: [],
        }
      : {}),
  },
};

export default nextConfig;
