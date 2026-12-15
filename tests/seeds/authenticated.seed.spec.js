import { test, expect } from '../fixtures/testFixtures.js';

test.describe('Application Seed (Authenticated)', () => {
  test('seed authenticated user session', async ({ authenticatedPage, urls, env }) => {
    await expect(authenticatedPage).toHaveURL(urls.HOME_PAGE, { timeout: env.timeouts.navigation });
  });
});
