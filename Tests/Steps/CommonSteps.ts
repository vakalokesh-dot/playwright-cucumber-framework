/**
 * CommonSteps.ts
 * Common step definitions used across all scenarios
 * These steps are reusable in any feature file
 */

import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { getPage as page} from '../../Utilities/Helpers/BrowserHelper.js';

/**
 * Common Given steps
 */
Given('user is on the application', async function () {
  await page().goto('about:blank');
});

/**
 * Common When steps
 */
When('user navigates back', async function () {
  await page().goBack();
});

When('user navigates forward', async function () {
  await page().goForward();
});

/**
 * Common Then steps
 */
Then('page title should contain {string}', async function (expectedTitle: string) {
  expect(await page().title()).toContain(expectedTitle);
});

Then('page URL should contain {string}', async function (expectedUrl: string) {
  expect(page().url()).toContain(expectedUrl);
});

Then('element {string} should be visible', async function (selector: string) {
  expect(page().isVisible(selector)).toBe(true);
});

Then('element {string} should not be visible', async function (selector: string) {
  expect(await page().isVisible(selector)).toBe(false);
});

Then('text {string} should be present on page', async function (text: string) {
  const textLocator = `text=${text}`;
  expect(await page().isVisible(textLocator)).toBe(true);
});
