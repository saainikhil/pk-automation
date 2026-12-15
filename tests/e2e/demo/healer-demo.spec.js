// Temporary demonstration spec for the Playwright Healer agent.
// Healed locator for the empty Cart heading using CartPage POM fixture.

import * as allure from 'allure-js-commons';
import { test, expect } from '../../fixtures/testFixtures.js';

test.describe('Healer Demo Suite', () => {
  test('DEMO-HEALER-001: Verify Cart heading with intentionally incorrect locator', async ({
    authenticatedPage,
    headerNav,
    cartPage,
    urls,
    env,
  }) => {
    await allure.epic('Peddamma Kitchen');
    await allure.feature('Healer Demo');
    await allure.story('Intentional Locator Failure Demonstration');
    await allure.severity('minor');

    // 1. Authenticated user starts on Home via authenticatedPage fixture and opens Cart
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });

    // 2. Verify the empty Cart heading via CartPage POM (getByTestId('empty-cart').getByRole('heading', { level: 2 }))
    await expect(cartPage.emptyCartHeading).toBeVisible();
  });
});
