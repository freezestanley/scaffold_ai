import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  retries: 0,
  use: {
    baseURL: "http://127.0.0.1:42173",
    trace: "on-first-retry"
  },
  webServer: [
    {
      command: "pnpm --filter @apps/micro-system dev",
      url: "http://127.0.0.1:42174",
      reuseExistingServer: false,
      timeout: 120_000
    },
    {
      command: "pnpm --filter @apps/host dev",
      url: "http://127.0.0.1:42173",
      reuseExistingServer: false,
      timeout: 120_000
    },
    {
      command: "pnpm --filter @apps/storybook storybook",
      url: "http://127.0.0.1:46006",
      reuseExistingServer: false,
      timeout: 120_000
    }
  ]
});
