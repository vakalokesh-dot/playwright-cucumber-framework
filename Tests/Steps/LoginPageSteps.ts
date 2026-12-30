/**
 * LoginPageSteps.ts
 * Step definitions for Login Page
 * All steps here can be used in any feature file for reusability
 */

import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { LoginPage } from '../../Executors/Pages/LoginPage.js';
import { getPage } from '../../Utilities/Helpers/BrowserHelper.js';
import { expect } from '@playwright/test';
import { readFileSync } from 'fs';
import path from 'path';
import { SwagPage } from '../../Executors/Pages/SwagPage.js';
import { PageTexts } from '../../Utilities/Constants/PageTexts.js';

const settingsPath = path.join(process.cwd(), 'Settings.json');
const settings = JSON.parse(readFileSync(settingsPath, 'utf-8'));
const loginPage = () => new LoginPage(getPage());
const swagPage = () => new SwagPage(getPage());

/**
 * Given steps for Login Page
 */
Given('user navigates to login {string} page', { timeout : 30000 },async function (site: string) {
  let url : string
  switch (site.toLowerCase()) {
    case 'saucedemo':
      url = settings.urls.SauceDemo;
      break;
    default:
      throw new Error(`Unknown URL: ${site}`);
  }
  await loginPage().navigate(url);
});

When('user logs in with {string} credentials', async function (username: string) {
  await loginPage().LoginToSwagLabs(username);
});

Then('login page title should be visible', async function () {
  const { header } = swagPage();
  await expect(header).toHaveText(PageTexts.SwagPage.Header);
});
