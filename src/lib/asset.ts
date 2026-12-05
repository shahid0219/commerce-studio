/**
 * Resolve a path inside `public/` against the app's base URL.
 *
 * The app is deployed to GitHub Pages under `/commerce-studio/`, so an
 * absolute path like `/assets/generated/product-tote.jpg` would otherwise be
 * requested from the domain root and 404. `import.meta.env.BASE_URL` is `/`
 * in local development and `/commerce-studio/` in the Pages build.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '')

export function asset(path: string): string {
  return `${base}${path}`
}
