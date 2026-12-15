import { test as base, expect } from '@playwright/test';
import env from '../config/env.js';
import URLS from '../constants/urls.js';
import MESSAGES from '../constants/messages.js';
import LoginPage from '../pages/LoginPage.js';
import HeaderNav from '../pages/HeaderNav.js';
import HomePage from '../pages/HomePage.js';
import ProductsPage from '../pages/ProductsPage.js';
import ProductDetailPage from '../pages/ProductDetailPage.js';
import CartPage from '../pages/CartPage.js';
import CheckoutPage from '../pages/CheckoutPage.js';
import loginData from '../testData/LoginData.json' with { type: 'json' };
import cartData from '../testData/CartData.json' with { type: 'json' };

/**
 * Custom Playwright Test fixtures shared by seed tests and agent-generated specs.
 */
export const test = base.extend({
  env: async ({}, use) => {
    await use(env);
  },

  urls: async ({}, use) => {
    await use(URLS);
  },

  messages: async ({}, use) => {
    await use(MESSAGES);
  },

  loginData: async ({}, use) => {
    await use({
      ...loginData,
      VALID_USER: env.getCredentials('VALID_USER'),
      INVALID_USER: env.getCredentials('INVALID_USER'),
    });
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  headerNav: async ({ page }, use) => {
    await use(new HeaderNav(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  productDetailPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  cartData: async ({}, use) => {
    await use(cartData);
  },

  authenticatedPage: async ({ page, loginPage, env: testEnv, urls }, use) => {
    const { username, password } = testEnv.getCredentials('VALID_USER');
    await loginPage.navigate();
    await expect(page).toHaveURL(urls.LOGIN_PAGE, { timeout: testEnv.timeouts.navigation });
    await loginPage.login(username, password);
    await expect(page).toHaveURL(urls.HOME_PAGE, { timeout: testEnv.timeouts.navigation });
    await use(page);
  },
});

export { expect };
