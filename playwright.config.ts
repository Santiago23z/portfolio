import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  // Python's single-threaded http.server (no extra dependency) queues requests,
  // so running desktop/mobile projects in parallel starves client hydration and
  // causes flaky timeouts. Serializing workers keeps the lightweight server viable.
  workers: 1,
  use: { baseURL: 'http://localhost:4173' },
  webServer: { command: 'python3 -m http.server 4173 --directory out', url: 'http://localhost:4173/en/', reuseExistingServer: true },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
})
