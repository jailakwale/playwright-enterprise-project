import { test as base, request } from '@playwright/test';
import { APIClient } from '../api/client/apiClient';
import { UserService } from '../api/services/user.service';
import { config } from '../config/config';

type ApiFixtures = {
  apiClient: APIClient;
  userService: UserService;
};

console.log(' SETTING UP API fixtures...');

export const test = base.extend<ApiFixtures>({
  apiClient: async ({}, use) => {
    const context = await request.newContext({
      baseURL: config.apiURL,
    });

    try {
      await use(new APIClient(context));
    } finally {
      await context.dispose();
    }
  },

  userService: async ({ apiClient }, use) => {
    await use(new UserService(apiClient));
  },

});

export { expect } from '@playwright/test';
