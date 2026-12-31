/**
 * WaitHelper.ts
 * Helper functions for waiting and synchronization
 */

import { getPage } from './BrowserHelper.js';
import { readFileSync } from 'fs';
import path from 'path';

const settingsPath = path.join(process.cwd(), 'Settings.json');
const settings = JSON.parse(readFileSync(settingsPath, 'utf-8'));

/**
 * Wait for element to be visible
 */
export async function waitForElement(selector: string, timeout?: number): Promise<void> {
  const page = getPage();
  await page.waitForSelector(selector, {
    timeout: timeout || settings.browserConfig.wait,
  });
}

/**
 * Wait for element to be hidden
 */
export async function waitForElementHidden(selector: string, timeout?: number): Promise<void> {
  const page = getPage();
  await page.waitForSelector(selector, {
    state: 'hidden',
    timeout: timeout || settings.browserConfig.wait,
  });
}

/**
 * Wait for navigation
 */
export async function waitForNavigation(timeout?: number): Promise<void> {
  const page = getPage();
  await page.waitForLoadState('networkidle', {
    timeout: timeout || settings.browserConfig.wait,
  });
}

/**
 * Wait for specific time (milliseconds)
 */
export async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Wait for function to return true
 */
export async function waitForCondition(
  condition: () => Promise<boolean>,
  timeout: number = settings.browserConfig.wait,
  interval: number = 500
): Promise<void> {
  const startTime = Date.now();
  while (Date.now() - startTime < timeout) {
    if (await condition()) {
      return;
    }
    await sleep(interval);
  }
  throw new Error(`Condition not met within ${timeout}ms`);
}
