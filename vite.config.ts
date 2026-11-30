import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string }
// The date players see, in China time: sv-SE formats as YYYY-MM-DD.
const buildDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date())

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(version),
    'import.meta.env.VITE_BUILD_DATE': JSON.stringify(buildDate),
    // Vercel sets VERCEL=1 in its builds. Web Analytics is served only by Vercel, so no other build turns it on.
    'import.meta.env.VITE_ANALYTICS': JSON.stringify(String(process.env.VERCEL === '1')),
  },
  test: {
    // Engine tests run in Node. A UI test opts in with `// @vitest-environment jsdom` on its first line.
    // Browser tests live in e2e/ and run under Playwright, not here.
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    // Tests that play whole hands take about a second here, but five or more on a two-core CI runner
    // while the Texas Hold'em simulations run beside them. Five seconds, the default, was not enough.
    testTimeout: 20_000,
  },
})
