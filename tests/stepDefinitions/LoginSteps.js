import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import LoginPage from '../pages/LoginPage.js';
import LoginData from '../testdata/LoginData.json' with { type: 'json' };
import URLS from '../constants/urls.js';

Given('the user is on the login page', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.page.goto(URLS.LOGIN_PAGE, {
    waitUntil: 'domcontentloaded',
    timeout: 30000,
  });
  await expect(this.page).toHaveURL(URLS.LOGIN_PAGE);
});

When('the user logs in with valid credentials', async function () {
  await this.loginPage.login(
    LoginData.VALID_USER.username,
    LoginData.VALID_USER.password
  );
});

When('the user attempts to login with a valid username and invalid password', async function () {
  await this.loginPage.login(
    LoginData.INVALID_USER.username,
    LoginData.INVALID_USER.password
  );
});

When('the user attempts to login with blank username and password', async function () {
  await this.loginPage.login(
    LoginData.EMPTY_CREDENTIALS.username,
    LoginData.EMPTY_CREDENTIALS.password
  );
});

When('the user attempts to login with blank username and valid password', async function () {
  await this.loginPage.login(
    LoginData.EMPTY_USERNAME.username,
    LoginData.VALID_USER.password
  );
});

When('the user attempts to login with valid username and blank password', async function () {
  await this.loginPage.login(
    LoginData.VALID_USER.username,
    LoginData.EMPTY_PASSWORD.password
  );
});

When('the user refreshes the page', async function () {
  await this.page.reload({ waitUntil: 'networkidle' });
});

Then('the user should be redirected to the home page', async function () {
  await expect(this.page).toHaveURL(URLS.HOME_PAGE, { timeout: 3000 });
  await expect(this.page).toHaveTitle(/Home \| Peddamma’s Kitchen/);
});

Then('the home page title should contain {string}', async function (expectedTitle) {
  const title = await this.page.title();
  await expect(title).toContain(expectedTitle);
});

Then('the user should remain on the login page', async function () {
  await expect(this.page).toHaveURL(URLS.LOGIN_PAGE);
  const visible = await this.loginPage.isLoginFormVisible();
  await expect(visible).toBe(true);
});

Then('the user should not reach the home page', async function () {
  await expect(this.page).not.toHaveURL(URLS.HOME_PAGE);
});

Then('the login form should remain visible', async function () {
  const visible = await this.loginPage.isLoginFormVisible();
  await expect(visible).toBe(true);
});

Then('the login page should show valid login fields and controls', async function () {
  await expect(await this.loginPage.getUsernamePlaceholder()).toBe('Enter username');
  await expect(await this.loginPage.getPasswordPlaceholder()).toBe('Enter password');
  await expect(await this.loginPage.getSignInButtonLabel()).toBe('Sign In');
  await expect(await this.loginPage.isLoginButtonEnabled()).toBe(true);
});

Then('the password field should mask user input', async function () {
  await expect(await this.loginPage.isPasswordMasked()).toBe(true);
});

Then('the login page should be served over HTTPS', async function () {
  await expect(this.page.url().startsWith('https://')).toBe(true);
});

Then('the login page should display navigation links', async function () {
  await expect(await this.loginPage.isNavigationLinkVisible('Home')).toBe(true);
  await expect(await this.loginPage.isNavigationLinkVisible('Order Food')).toBe(true);
  await expect(await this.loginPage.isNavigationLinkVisible('About Us')).toBe(true);
  await expect(await this.loginPage.isNavigationLinkVisible('Contact Us')).toBe(true);
});

Then('the user should still be authenticated after page refresh', async function () {
  await expect(this.page).toHaveURL(URLS.HOME_PAGE, { timeout: 30000 });
});

