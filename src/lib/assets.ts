/**
 * Bump this when you replace PNGs in public/images/ during development.
 * Appended as a query string so browsers and the Next.js image optimiser
 * do not serve stale versions of the same filename.
 */
export const ASSET_VERSION = "2";

export function asset(path: string): string {
  return `${path}?v=${ASSET_VERSION}`;
}
