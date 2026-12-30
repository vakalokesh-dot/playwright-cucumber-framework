import { Page } from "playwright";
import { SwagPageLocators } from "../Locators/SwagPageLocators.js";

export class SwagPage extends SwagPageLocators {
    constructor(page: Page) {
        super(page);
    }
}