import type { NextConfig } from "next";

/**
 * Two build modes, matching flipwiredesign.
 *
 * Default: server build with next/image optimisation (Vercel, `npm start`).
 *
 * `STATIC_EXPORT=1 npm run build` emits a fully static site to `out/` for
 * GitHub Pages. Image optimisation is off, so compress photos before
 * committing them.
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
    unoptimized: isStaticExport,
  },
};

export default nextConfig;
