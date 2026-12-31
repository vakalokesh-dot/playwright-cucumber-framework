/**
 * Hooks.ts
 * Before/After hooks for test scenarios and steps
 */

import { Before, After, BeforeStep, AfterStep, ITestCaseHookParameter, setDefaultTimeout } from '@cucumber/cucumber';
import {
  launchBrowser,
  createContext,
  createPage,
  closePage,
  closeContext,
  closeBrowser,
} from '../Helpers/BrowserHelper.js';
import { Logger } from '../Helpers/LoggerHelper.js';
import { takeScreenshotOnFailure } from '../Helpers/ScreenshotHelper.js';
import { request } from 'playwright';
import { readFileSync } from 'fs';

const { browserConfig } = JSON.parse(readFileSync('Settings.json', 'utf-8'));
setDefaultTimeout(browserConfig.wait);

Before({ tags: '@api' }, async function (this: any) {
  const { urls } = JSON.parse(readFileSync('Settings.json', 'utf-8'));
  this.api = await request.newContext({ baseURL: urls.BookerApi });
});

After({ tags: '@api' }, async function (this: any) {
  await this.api?.dispose();
});

/**
 * Before Scenario Hook
 * Runs before each scenario
 */
Before({ tags: 'not @api' }, async function (scenario: ITestCaseHookParameter) {
  Logger.info(`\n═══ Scenario: ${scenario.pickle.name} ═══\n`);

  try {
    // Launch browser
    await launchBrowser();

    // Create context
    await createContext();

    // Create page
    await createPage();
  } catch (error) {
    Logger.error(`Failed to initialize browser: ${error}`);
    throw error;
  }
});

/**
 * Before Step Hook
 * Runs before each step
 */
BeforeStep(async function (result: any) {
  const stepText = result?.step?.text ?? result?.pickleStep?.text;
  if (stepText) {
    Logger.debug(`Executing step: ${stepText}`);
  }
});

/**
 * After Step Hook
 * Runs after each step
 */
AfterStep(async function (step: any) {
  const stepText = step?.step?.text ?? step?.pickleStep?.text ?? 'Step';
  const status = step?.result?.status;

  if (status === 'PASSED') {
    Logger.info(`✓ STEP PASSED: ${stepText}`);
  } else if (status === 'FAILED') {
    Logger.error(`✗ STEP FAILED: ${stepText}`);
    Logger.error(`   Error: ${step?.result?.message ?? 'Unknown error'}`);
  } else if (status === 'SKIPPED') {
    Logger.info(`⊘ STEP SKIPPED: ${stepText}`);
  }
});

/**
 * After Scenario Hook
 * Runs after each scenario
 */
After(async function (scenario: ITestCaseHookParameter) {
  try {
    // Take screenshot on failure
    if (scenario.result?.status === 'FAILED') {
      const isApi = scenario.pickle.tags.some((tag) => tag.name === '@api');
      const screenshotPath = isApi ? null : await takeScreenshotOnFailure(scenario.pickle.name);
      if (screenshotPath) {
        Logger.info(`📸 Screenshot saved: ${screenshotPath}`);
      }
      Logger.error(`\n✗ SCENARIO FAILED: ${scenario.pickle.name}\n`);
    } else if (scenario.result?.status === 'PASSED') {
      Logger.info(`✓ SCENARIO PASSED: ${scenario.pickle.name}\n`);
    }
  } catch (error) {
    Logger.error(`Error in After hook: ${error}`);
  } finally {
    try {
      // Cleanup
      await closePage();
      await closeContext();
      await closeBrowser();
    } catch (cleanupError) {
      Logger.error(`Error during cleanup: ${cleanupError}`);
    }
  }
});
