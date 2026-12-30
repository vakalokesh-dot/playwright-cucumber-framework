/**
 * ScreenshotHelper.ts
 * Helper functions for capturing screenshots
 */

import { getPage } from './BrowserHelper.js';
import { mkdirSync } from 'fs';
import path from 'path';
import { readFileSync } from 'fs';

const settingsPath = path.join(process.cwd(), 'Settings.json');
const settings = JSON.parse(readFileSync(settingsPath, 'utf-8'));

/**
 * Take screenshot of the page
 */
export async function takeScreenshot(filename: string): Promise<string> {
  const page = getPage();
  const screenshotsPath = settings.reporting.screenshotsPath;

  // Create directory if not exists
  mkdirSync(screenshotsPath, { recursive: true });

  const filepath = path.join(screenshotsPath, filename);
  await page.screenshot({ path: filepath });

  return filepath;
}

/**
 * Take screenshot of specific element
 */
export async function takeElementScreenshot(selector: string, filename: string): Promise<string> {
  const page = getPage();
  const screenshotsPath = settings.reporting.screenshotsPath;

  mkdirSync(screenshotsPath, { recursive: true });

  const filepath = path.join(screenshotsPath, filename);
  const element = await page.$(selector);

  if (!element) {
    throw new Error(`Element not found: ${selector}`);
  }

  await element.screenshot({ path: filepath });
  return filepath;
}

/**
 * Take screenshot on failure
 */
export async function takeScreenshotOnFailure(testName: string): Promise<string | null> {
  if (!settings.reporting.screenshotOnFailure) {
    return null;
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `${testName}_failed_${timestamp}.png`;

  return takeScreenshot(filename);
}
