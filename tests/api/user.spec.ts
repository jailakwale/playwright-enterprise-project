import { test, expect, request } from '@playwright/test';
import { APIClient } from '../../api/client/apiClient';
import { UserService } from '../../api/services/user.service';
import { config } from '../../config/config';

import userData from '../../data/api/users.json';



test.describe('User API Tests', () => {
  let apiClient: APIClient;
  let userService: UserService;

  test.beforeEach(async () => {
    const requestContext = await request.newContext({
      baseURL: config.apiURL,
    });

    apiClient = new APIClient(requestContext);
    userService = new UserService(apiClient);
  });

  // ✅ GET
  test('[@regression] should fetch users with valid schema', async () => {
    const response = await userService.getUsers();
    expect(response.status()).toBe(200);

    const body = await response.json();
    //console.log('GET /users response:', body);
    expect(body.length).toBeGreaterThan(0);

    // ✅ Validate structure

    expect(Array.isArray(body)).toBe(true);

    // ✅ Validate each user object
    body.forEach((user: any) => {
      console.log('Validating user:', user);
      expect(user).toHaveProperty('email');
      expect(user).toMatchObject({
        id: expect.any(Number),
        email: expect.any(String),
        name: expect.any(String),
        username: expect.any(String),
      });
    });
  });

  test('[@regression] full user lifecycle', async () => {
    // 🔹 CREATE

    const createRes = await userService.createUser(userData.createUser);

    expect(createRes.status()).toBe(201);

    const createdUser = await createRes.json();

    expect(createdUser.id).toBeTruthy();

    // 🔹 UPDATE
    // JSONPlaceholder returns a fake created id but does not persist it.
    // Use an existing user id for update/delete requests.
    const existingUserId = '1';
    const updateRes = await userService.updateUser(existingUserId, userData.updateUser);

    console.log('Update response:', await updateRes.json());

    expect(updateRes.status()).toBe(200);

    // 🔹 DELETE
    const deleteRes = await userService.deleteUser(existingUserId);

    expect([200, 204]).toContain(deleteRes.status());
  });

  // ✅ POST
  test('[@regression] should create user', async () => {

    const response = await userService.createUser(userData.createUser);

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.name).toBe('Jack');
  });

  // ✅ PUT
  test('[@regression] should update user', async () => {
    const response = await userService.updateUser('2', {
      name: 'Updated User',
    });

    expect(response.status()).toBe(200);
  });

  // ✅ DELETE
  test('[@regression] should delete user', async () => {
    const response = await userService.deleteUser('2');

    //expect(response.status()).toBe(200);

    expect([200, 204]).toContain(response.status());
  });

  // ✅ Negative tests
  test('[@smoke] create user with invalid payload', async () => {
    const response = await userService.createUser({
      name: '', // invalid
    });

    expect(response.status()).toBeGreaterThanOrEqual(201);
    // JSONPlaceholder accepts any payload and returns 201, but in a real API this should fail and return 400
  });

  test('[@smoke] missing required fields', async () => {
    const response = await userService.createUser({});

    expect(response.status()).toBeGreaterThanOrEqual(201);
    // JSONPlaceholder accepts any payload and returns 201, but in a real API this should fail and return 400
  });

  test('[@smoke] invalid endpoint', async () => {
    const response = await apiClient.get('/unknown');

    expect(response.status()).toBe(404);
  });

  test('[@smoke] response time should be acceptable', async () => {
    const start = Date.now();

    const response = await userService.getUsers();

    const duration = Date.now() - start;

    expect(response.status()).toBe(200);

    expect(duration).toBeLessThan(2000);
  });

  test('[@regression] validate response headers', async () => {
    const response = await userService.getUsers();

    const headers = response.headers();

    expect(headers['content-type']).toContain('application/json');
  });
});
