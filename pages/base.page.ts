import { Page } from '@playwright/test';
// Import Playwright Page object (browser tab abstraction)

export class BasePage {
    protected page: Page;
    // 'protected' means:
    // accessible inside this class AND child classes (inheritance)

    constructor(page: Page) {
        this.page = page;
        // Assign Playwright page instance to class
    }

    async navigate(url: string) {
        // Generic navigation method usable by all pages

        await this.page.goto(url);
        // Playwright function:
        // navigates browser to given URL
    }

    async getTitle(): Promise<string> {
        // Returns page title

        return await this.page.title();
        // Playwright API → fetches document.title
    }
}