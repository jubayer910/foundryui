/**
 * URL of a static .html file in public/ (library previews, Figma payloads).
 *
 * Cloudflare static assets answer "/x.html" with a 307 to "/x", so every preview iframe cost an extra round trip
 * (8-16 redirects per library page). In production ask for "/x" directly. `next dev` serves public/ by exact file
 * name only, so it keeps the extension.
 */
// Dec 16 2026: assets run with html_handling "none" (wrangler.jsonc), so "/x.html" is served directly with no
// redirect and the extensionless form is only kept working by worker.ts for old links. Ask for the file name.
export const staticHtml = (path: string) => path;
