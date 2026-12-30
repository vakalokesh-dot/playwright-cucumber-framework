import { Page, test } from '@playwright/test';

export class SwagPageLocators {
    constructor(protected page : Page) {}

    get header() {
        return this.page.locator('.app_logo').filter({visible: true}).first();
    }
}