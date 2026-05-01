import { chromium } from '@playwright/test';
// Import browser launcher (NOT test)

import { LoginPage } from '../../pages/login.page';
import { config } from '../../config/config';


// This is a plain async function (NOT a test)
async function globalSetup() {

    console.log('💾 Running global auth setup...');
    console.log('💾 Generating STORAGE STATE (login once)');

    // Launch browser manually
    const browser = await chromium.launch();

    // Create new context (like a fresh session)
    const context = await browser.newContext();

    const page = await context.newPage();

    const loginPage = new LoginPage(page);

    // Perform login
    await page.goto(config.baseURL);

    await loginPage.login(config.username, config.password);

    await page.waitForURL('**/inventory.html');

    // Save storage state
    await context.storageState({ path: 'storageState.json' });

    // Close browser
    await browser.close();
}


// Export function (required)
export default globalSetup;





// import { test as setup } from '@playwright/test';
// import { LoginPage } from '../../pages/login.page';
// import { config } from '../../config/config';

// setup('authenticate', async ({ page }) => {

//     console.log('💾 Generating STORAGE STATE (login once)');

//     const loginPage = new LoginPage(page);

//     await page.goto(config.baseURL);

//     await loginPage.login(config.username, config.password);

//     await page.waitForURL('**/inventory.html');

//     // Save login session
//     await page.context().storageState({ path: 'storageState.json' });
// });