import { test as base } from './base.fixture';
import { Page } from '@playwright/test';


// Define new fixture type
type AuthFixtures = {
    authPage: Page;
};


// Extend base fixture
export const test = base.extend<AuthFixtures>({

    authPage: async ({ page, config }, use) => {

        console.log('🔐 USING AUTH FIXTURE - logging in via UI');

        // Step 1: Navigate to login
        await page.goto(config.baseURL);

        // Step 2: Perform login (example)
        await page.fill('#user-name', config.username);
        await page.fill('#password', config.password);
        await page.click('#login-button');

        // ...existing code...

        // Check if the 'Change your password' popup appears and close it
        const popupSelector = 'text=Change your password';
        if (await page.isVisible(popupSelector)) {
            await page.click('text=OK'); // Close the popup
        }

        // ...existing code...

        // Step 3: Wait for successful login
        //await page.waitForURL('**/inventory.html');

        await page.waitForURL(/.*inventory\.html/);
        /* 
    
        /.*inventory\.html/  This is a regex literal in JavaScript (note the /.../).
    
        dot(.) Matches any single character. Example: a, 1, /, -, etc. 
        Asterisk(*) Means: 0 or more occurrences of the previous token
        Therefore  .*   means “match anything, any length”
    
        \. means actual dot(.), basically \ is an escape character.
    
        */

        // Provide authenticated page
        await use(page);
    },

});

export { expect } from '@playwright/test';