import { test, expect } from '../fixtures/base.fixture';  // Import default Playwright test


test('verify baseURL from config', async ({ page, config }) => {
  
  await page.goto(config.baseURL);
  // Uses config from fixture

  await expect(page).toHaveURL(config.baseURL);
});