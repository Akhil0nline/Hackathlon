import { defineConfig, devices } from '@playwright/test';
import { OrtoniReportConfig } from 'ortoni-report';
import * as os from 'os';

const ortoniConfig: OrtoniReportConfig = {
  open: 'never',
  folderPath: 'ortoni-report',
  filename: 'index.html',
  title: 'IntelliTest Ortoni Report',
  projectName: 'IntelliTest',
  testType: 'Functional',
  authorName: os.userInfo().username,
  base64Image: false,
  stdIO: false,
  meta: {
    environment: process.env.NODE_ENV || 'development',
  },
};

export default defineConfig({
  testDir: './tests/generated',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: [
    ['list'],
    ['ortoni-report', ortoniConfig],
  ],
  outputDir: 'test-results',
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    trace: 'on',
    video: 'on',
    screenshot: 'on',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
