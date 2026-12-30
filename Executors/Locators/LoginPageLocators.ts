/**
 * LoginPageLocators.ts
 * All locators for Login Page
 */

import { Page } from 'playwright';

let page: Page;

export class LoginPageLocators {
  protected page: Page;

  constructor(pageInstance: Page) {
    page = pageInstance;
    this.page = pageInstance;
  }

  get usernameInput() {
    return page.locator('#user-name').filter({visible: true});
  }
   get passwordInput() {
    return page.locator('#password').filter({visible: true});
  }
  get loginButton() {
    return page.locator('#login-button').filter({visible: true});
  }
}
