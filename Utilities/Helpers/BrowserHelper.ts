/**
 * BrowserHelper.ts
 * Helper functions for browser initialization and management
 */

import { Browser, Page, chromium, firefox, webkit, BrowserContext } from 'playwright';
import { readFileSync } from 'fs';
import path from 'path';

const settingsPath = path.join(process.cwd(), 'Settings.json');
const settings = JSON.parse(readFileSync(settingsPath, 'utf-8'));

let browser: Browser | null = null;
let context: BrowserContext | null = null;
let page: Page | null = null;

/**
 * Launch browser based on settings
 */
export async function launchBrowser(): Promise<Browser> {
  const browserType = process.env.BROWSER || settings.browserConfig.browserType;
  // Azure DevOps sets TF_BUILD; build agents have no screen
  const config = {
    ...settings.browserConfig,
    headless: process.env.CI || process.env.TF_BUILD ? true : settings.browserConfig.headless,
  };

  switch (browserType.toLowerCase()) {
    case 'firefox':
      browser = await firefox.launch(config);
      break;
    case 'webkit':
      browser = await webkit.launch(config);
      break;
    case 'chromium':
    default:
      browser = await chromium.launch(config);
  }

  return browser;
}

/**
 * Create a new browser context
 */
export async function createContext(): Promise<BrowserContext> {
  if (!browser) {
    throw new Error('Browser not launched');
  }

  context = await browser.newContext({
    viewport: settings.viewportConfig,
  });

  return context;
}

/**
 * Create a new page
 */
export async function createPage(): Promise<Page> {
  if (!context) {
    throw new Error('Context not created');
  }

  page = await context.newPage();
  return page;
}

/**
 * Get current page instance
 */
export function getPage(): Page {
  if (!page) {
    throw new Error('Page not initialized');
  }
  return page;
}

/**
 * Get current browser instance
 */
export function getBrowser(): Browser {
  if (!browser) {
    throw new Error('Browser not initialized');
  }
  return browser;
}

/**
 * Close page
 */
export async function closePage(): Promise<void> {
  if (page) {
    await page.close();
    page = null;
  }
}

/**
 * Close context
 */
export async function closeContext(): Promise<void> {
  if (context) {
    await context.close();
    context = null;
  }
}

/**
 * Close browser
 */
export async function closeBrowser(): Promise<void> {
  if (browser) {
    await browser.close();
    browser = null;
  }
}
