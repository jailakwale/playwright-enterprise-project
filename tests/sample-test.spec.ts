import { test, expect } from '../fixtures/auth.fixture';

test('inventory should load', async ({ authPage }) => {

    await console.log(authPage.url());
    //await expect(authPage).toHaveURL(/inventory/);
});