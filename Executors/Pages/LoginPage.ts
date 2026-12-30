/**
 * LoginPage.ts
 * Login Page Object Model
 * Extends LoginPageLocators
 */

import { Page } from 'playwright';
import { LoginPageLocators } from '../Locators/LoginPageLocators.js';
import { readFileSync } from 'fs';
import path from 'path';
const settingsPath = path.join(process.cwd(), 'Settings.json');
const settings = JSON.parse(readFileSync(settingsPath, 'utf-8'));

export class LoginPage extends LoginPageLocators {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async navigate(url: string): Promise<void> {
    await this.page.goto(url);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async LoginToSwagLabs(username: string): Promise<void> {
    const details = settings.testData[username];
    if (!details) {
      throw new Error(`No test data found for username key: ${username}`);
    }
    
    await this.usernameInput.fill(details.username);
    await this.passwordInput.fill(details.password);
    await this.loginButton.click();
  }
}
