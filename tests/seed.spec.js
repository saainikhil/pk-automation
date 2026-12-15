import { test, expect } from './fixtures/testFixtures.js';

test.describe('Application Seed (Unauthenticated)', () => {
  test('seed', async ({ page, loginPage, urls, env }) => {
    await loginPage.navigate();
    await expect(page).toHaveURL(urls.LOGIN_PAGE, { timeout: env.timeouts.navigation });
    await expect(loginPage.usernameTextbox).toBeVisible();
    await expect(loginPage.passwordTextbox).toBeVisible();
    await expect(loginPage.signInButton).toBeVisible();
  });
});
