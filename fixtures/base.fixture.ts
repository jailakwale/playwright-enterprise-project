import { test as base } from '@playwright/test'; //Import playwright's test function and rename it to 'base' for extension
import { config } from '../config/config';//Import our environment configuration which includes credentials
//Define custom fixture types
type MyFixtures = {
  config: typeof config; // we expose the config object as a fixture inside tests
};


//Extend playwright test
export const test = base.extend<MyFixtures>({
  // Define 'config' fixture
  config: async ({ }, use) => {
    // 'use' is a callback that provides the fixture value to the test
    await use(config);
    // Pass config to test
  },
});

// Re-export expect for convenience
export { expect } from '@playwright/test';