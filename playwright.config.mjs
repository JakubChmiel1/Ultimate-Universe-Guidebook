import { defineConfig } from '@playwright/test';
const port = process.env.PORT || '4174';
export default defineConfig({
  testDir: './tests', timeout: 30000, workers: 1,
  use: { baseURL: `http://127.0.0.1:${port}`, viewport: { width: 1440, height: 900 }, launchOptions: { executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe' } },
  webServer: { command: 'node tools/serve.mjs', url: `http://127.0.0.1:${port}`, reuseExistingServer: false, env: { PORT: port } }
});
