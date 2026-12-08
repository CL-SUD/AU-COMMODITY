// Set by next.config.ts; non-empty only on a GitHub Pages project site.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes a site-root path ("/", "/#compliance", "/trade-flow/") with the
 * base path, so plain <a> links work on GitHub Pages. Same-page anchors
 * ("#x"), mailto: and external URLs are returned unchanged.
 */
export function withBase(href: string) {
  return href.startsWith("/") ? `${BASE_PATH}${href}` : href;
}
