import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4173';
const installedEdge = [process.env['ProgramFiles(x86)'], process.env.ProgramFiles]
  .filter(Boolean)
  .map((directory) => join(directory, 'Microsoft', 'Edge', 'Application', 'msedge.exe'))
  .find(existsSync);
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || installedEdge;

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.mjs',
  workers: 1,
  timeout: 60_000,
  use: {
    baseURL,
    browserName: 'chromium',
    viewport: { width: 1024, height: 768 },
    reducedMotion: 'reduce',
    launchOptions: { executablePath },
    trace: 'retain-on-failure',
  },
  webServer: process.env.PLAYWRIGHT_BASE_URL ? undefined : {
    command: 'node scripts/serve.mjs',
    url: baseURL,
    reuseExistingServer: true,
  },
});
