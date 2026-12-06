/**
 * URL of a static .html file in public/ (library previews, Figma payloads).
 *
 * Cloudflare static assets answer "/x.html" with a 307 to "/x", so every preview iframe cost an extra round trip
 * (8-16 redirects per library page). In production ask for "/x" directly. `next dev` serves public/ by exact file
 * name only, so it keeps the extension.
 */
export const staticHtml = (path: string) => (process.env.NODE_ENV === "production" ? path.replace(/\.html$/, "") : path);
