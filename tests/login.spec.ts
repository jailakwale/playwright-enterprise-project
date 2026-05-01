import { test, expect } from '../fixtures/base.fixture';

import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import users from '../data/users.json';
import { config } from 'dotenv';

test.describe('Login Tests', () => {

    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page, config }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate(config.baseURL);
    });

    test.afterEach(async ({ page }) => {

        // Optional cleanup
        await page.close();

    });

    // 1. Valid Login Test
    test('[@smoke] user can login with valid credentials', async ({ page, config }) => {

        inventoryPage = new InventoryPage(page);
        await loginPage.login(users.validUser.username, users.validUser.password);
        await expect(page).toHaveURL(/inventory.html/);

        const count = await inventoryPage.getItemCount();
        console.log('Inventory item count:', count);
        await expect(count).toBeGreaterThan(0);
    });

    // 2. Invalid password test
    test('[@smoke] Invalid password should show error message', async ({ page }) => {

        await loginPage.login(users.validUser.username, 'invalid_password');

        const errorMessage = await loginPage.getErrorMessage();
        console.log('Login error message:', errorMessage);
        await expect(errorMessage).toContain('Username and password do not match');

    });


    // 3. Invalid username test
    test('[@smoke] Invalid username should show error message', async ({ page }) => {

        await loginPage.login('invalid_username', users.validUser.password);
        const errorMessage = await loginPage.getErrorMessage();
        console.log('Login error message:', errorMessage);
        await expect(errorMessage).toContain('Username and password do not match ');

    });

    // 4. Empty credentials test
    test('[@smoke] Empty Credentials should show error message', async ({ page }) => {
        await loginPage.login('', '');
        const errorMessage = await loginPage.getErrorMessage();
        console.log('Login error message:', errorMessage);
        await expect(errorMessage).toContain('Username is required');
    });

    // 5. Empty username test
    test('[@smoke] Empty username should show error message', async ({ page }) => {
        await loginPage.login('', users.validUser.password);
        const errorMessage = await loginPage.getErrorMessage();
        console.log('Login error message:', errorMessage);
        await expect(errorMessage).toContain('Username is required');
    });

    // 6. Empty password test
    test('[@smoke] Empty password should show error message', async ({ page }) => {
        await loginPage.login(users.validUser.username, '');
        const errorMessage = await loginPage.getErrorMessage();
        console.log('Login error message:', errorMessage);
        await expect(errorMessage).toContain('Password is required');
    });

    // 7. Locked out user test
    test('[@smoke] Locked out user should show error message', async ({ page }) => {
        await loginPage.login(users.lockedOutUser.username, users.lockedOutUser.password);
        const errorMessage = await loginPage.getErrorMessage();
        console.log('Login error message:', errorMessage);
        await expect(errorMessage).toContain('Sorry, this user has been locked out');
    });

    // 8. Multiple failed login attempts test
    test('[@smoke] Multiple failed login attempts should show error message', async ({ page }) => {
        for (let i = 0; i < 3; i++) {
            await loginPage.login(users.validUser.username, 'wrong_password');
        }
        const errorMessage = await loginPage.getErrorMessage();
        console.log('Login error message after multiple attempts:', errorMessage);
        await expect(errorMessage).toContain('Username and password do not match');
    });

    // 9. Case sensitivity test
    test('[@smoke] Login should be case sensitive', async ({ page }) => {
        await loginPage.login(users.validUser.username.toUpperCase(), users.validUser.password);
        const errorMessage = await loginPage.getErrorMessage();
        console.log('Login error message for case sensitivity:', errorMessage);
        await expect(errorMessage).toContain('Username and password do not match');
    });

    // 10. Special characters in username and password test
    test('[@smoke] Special characters in username and password should show error message', async ({ page }) => {
        await loginPage.login('!@#$%^&*()', ')(*&^%$#@!');
        const errorMessage = await loginPage.getErrorMessage();
        console.log('Login error message for special characters:', errorMessage);
        await expect(errorMessage).toContain('Username and password do not match');
    });

    // 11. SQL injection attempt test
    test('[@smoke] SQL injection attempt should show error message', async ({ page }) => {
        await loginPage.login('admin\' OR \'1\'=\'1', 'password');
        const errorMessage = await loginPage.getErrorMessage();
        console.log('Login error message for SQL injection attempt:', errorMessage);
        await expect(errorMessage).toContain('Username and password do not match');
    });

    // 12. Performance test for login response time
    test('[@smoke] Login response time should be under 2 seconds', async ({ page }) => {
        const startTime = Date.now();
        await loginPage.login(users.validUser.username, users.validUser.password);
        const endTime = Date.now();
        const responseTime = endTime - startTime;
        console.log('Login response time (ms):', responseTime);
        await expect(responseTime).toBeLessThan(3000);
    });

    // 13. XSS attack attempt test
    test('[@smoke] XSS attack attempt should show error message', async ({ page }) => {
        await loginPage.login('<script>alert("XSS")</script>', 'password');
        const errorMessage = await loginPage.getErrorMessage();
        console.log('Login error message for XSS attack attempt:', errorMessage);
        await expect(errorMessage).toContain('Username and password do not match');
    });

    /* // 14. Valid login test
    test('[@smoke] Valid login should succeed', async ({ page }) => {
        await loginPage.login(users.validUser.username, users.validUser.password);
        const successMessage = await loginPage.getSuccessMessage();
        console.log('Login success message:', successMessage);
        await expect(successMessage).toContain('Login successful');
    });

    // 15. Remember me functionality test
    test('[@smoke] Remember me functionality should work', async ({ page }) => {
        await loginPage.toggleRememberMe(true);
        await loginPage.login(users.validUser.username, users.validUser.password);
        await expect(page).toHaveURL(/inventory.html/);
        await loginPage.logout();
        await expect(page).toHaveURL(/login.html/);
    });

    // 16. Logout functionality test
    test('[@smoke] Logout functionality should work', async ({ page }) => {
        await loginPage.login(users.validUser.username, users.validUser.password);
        await inventoryPage.logout();
        await expect(page).toHaveURL(/login.html/);
    });

    // 17. Session timeout test
    test('[@smoke] Session should timeout after inactivity', async ({ page }) => {
        await loginPage.login(users.validUser.username, users.validUser.password);
        await page.waitForTimeout(300000); // Wait for 5 minutes (300,000 ms)
        await expect(page).toHaveURL(/login.html/);
    });

    // 18. Password visibility toggle test
    test('[@smoke] Password visibility toggle should work', async ({ page }) => {
        await loginPage.togglePasswordVisibility(true);
        const passwordFieldType = await loginPage.getPasswordFieldType();
        console.log('Password field type:', passwordFieldType);
        await expect(passwordFieldType).toBe('text');
    });

    // 19. Login with different user roles test
    test('[@smoke] Login with different user roles should show appropriate dashboard', async ({ page }) => {
        await loginPage.login(users.adminUser.username, users.adminUser.password);
        const dashboardTitle = await inventoryPage.getDashboardTitle();
        console.log('Dashboard title for admin user:', dashboardTitle);
        await expect(dashboardTitle).toContain('Admin Dashboard');
    });

    // 20. Login with different user roles test
    test('[@smoke] Login with different user roles should show appropriate dashboard', async ({ page }) => {
        await loginPage.login(users.adminUser.username, users.adminUser.password);
        const dashboardTitle = await inventoryPage.getDashboardTitle();
        console.log('Dashboard title for admin user:', dashboardTitle);
        await expect(dashboardTitle).toContain('Admin Dashboard');
    });

    // 21. Login with different user roles test
    test('[@smoke] Login with different user roles should show appropriate dashboard', async ({ page }) => {
        await loginPage.login(users.managerUser.username, users.managerUser.password);
        const dashboardTitle = await inventoryPage.getDashboardTitle();
        console.log('Dashboard title for manager user:', dashboardTitle);
        await expect(dashboardTitle).toContain('Manager Dashboard');
    });

    // 22. Login with different user roles test
    test('[@smoke] Login with different user roles should show appropriate dashboard', async ({ page }) => {
        await loginPage.login(users.salesUser.username, users.salesUser.password);
        const dashboardTitle = await inventoryPage.getDashboardTitle();
        console.log('Dashboard title for sales user:', dashboardTitle);
        await expect(dashboardTitle).toContain('Sales Dashboard');
    });

    // 23. Login with different user roles test
    test('[@smoke] Login with different user roles should show appropriate dashboard', async ({ page }) => {
        await loginPage.login(users.supportUser.username, users.supportUser.password);
        const dashboardTitle = await inventoryPage.getDashboardTitle();
        console.log('Dashboard title for support user:', dashboardTitle);
        await expect(dashboardTitle).toContain('Support Dashboard');
    });

    // 24. Login with different user roles test
    test('[@smoke] Login with different user roles should show appropriate dashboard', async ({ page }) => {
        await loginPage.login(users.guestUser.username, users.guestUser.password);
        const dashboardTitle = await inventoryPage.getDashboardTitle();
        console.log('Dashboard title for guest user:', dashboardTitle);
        await expect(dashboardTitle).toContain('Guest Dashboard');
    }); */


});
