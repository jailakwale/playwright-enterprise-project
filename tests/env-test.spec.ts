import { test, expect } from '@playwright/test';
import { config } from '../config/config';

test('Validate environment config', async ({ page }) => {
  //await page.goto(config.baseURL);

  console.log('Base URL:', config.baseURL);
  console.log('API URL:', config.apiURL);


  expect(config.baseURL).toBeTruthy();
  expect(config.apiURL).toBeTruthy();
  
});