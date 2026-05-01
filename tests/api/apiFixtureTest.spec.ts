import { test, expect } from '../../fixtures/api.fixture';


test('get users', async ({ userService }) => {

  const response = await userService.getUsers();
  console.log('Response status:', response.status());
  console.log('Response body:', await response.json());
  console.log('Response headers:', response.headers());
  console.log('Response statusText:', response.statusText());
  console.log('Response ok:', response.ok());
  console.log('Response url:', response.url());


  expect(response.status()).toBe(200);
});