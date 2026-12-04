import { defineConfig } from '@playwright/test';

// 模擬（第5回形式）の設定。リポジトリ直下から npx playwright test -c mock5 で動かす
// 模範解答は answers.config.ts（npm run mock5:answers）
export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  retries: 0,
  use: {
    baseURL: process.env.BASE_URL || 'https://bookshelf-practice-v5.web.app',
    headless: true,
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
});
