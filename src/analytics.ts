import { inject } from "@vercel/analytics"

/**
 * Turns on Vercel Web Analytics: page views only, with no cookies and nothing in browser storage. vite.config.ts sets
 * `VITE_ANALYTICS` to "true" only in a build made on Vercel, because the script this loads, `/_vercel/insights/script.js`,
 * exists only there. Anywhere else (the dev server, the browser tests, a local preview) the request would fail. The
 * value is a string because Vitest turns every env value into one.
 */
export function startAnalytics(enabled = import.meta.env.VITE_ANALYTICS === "true") {
  if (enabled) inject({ framework: "vite" })
}
