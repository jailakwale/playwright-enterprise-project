import { Page } from '@playwright/test';
import { BasePage } from './base.page';
// Inherit BasePage

export class LoginPage extends BasePage {

    // Locators (selectors)
    private usernameInput = '#user-name';
    private passwordInput = '#password';
    private loginButton = '#login-button';
    private errorMessageContainer = '[data-test="error"]';

    constructor(page: Page) {
        super(page);
        // Call parent constructor
    }

    async login(username: string, password: string) {
        // Business action: login

        await this.page.fill(this.usernameInput, username);
        // fill() → enters text into input field

        await this.page.fill(this.passwordInput, password);

        await this.page.click(this.loginButton);
        // click() → triggers button click
    }


    async getErrorMessage(): Promise<string> {
        // Fetches error message text after failed login
        
        await this.page.waitForSelector(this.errorMessageContainer);
        // waitForSelector() → waits until element appears in DOM

        return (await this.page.textContent(this.errorMessageContainer)) || '';
        // textContent() → retrieves visible text of element
    }   
}