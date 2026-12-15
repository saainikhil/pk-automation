// spec: specs/login.plan.md
// seed: tests/seed.spec.js
// auth-seed: tests/seeds/authenticated.seed.spec.js

import * as allure from 'allure-js-commons';
import { test, expect } from '../../fixtures/testFixtures.js';

async function attachAllureMetadata({ tmsId, story, severity = 'normal' }) {
  await allure.epic('Peddamma Kitchen');
  await allure.feature('Authentication & Login');
  await allure.story(story);
  await allure.tms(tmsId);
  await allure.severity(severity);
}

test.describe('Login & Authentication Suite', () => {
  test('TC-LOGIN-001: Successful login redirects to Home and initializes session state @smoke', async ({
    page,
    loginPage,
    headerNav,
    loginData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-LOGIN-001',
      story: 'Valid Login & Session Initialization',
      severity: 'blocker',
    });

    const { username, password } = loginData.VALID_USER;

    // 1. Navigate to login page
    await loginPage.navigate();
    await expect(page).toHaveURL(urls.LOGIN_PAGE, { timeout: env.timeouts.navigation });

    // 2. Authenticate with valid user credentials
    await loginPage.login(username, password);

    // 3. Verify redirect, home title, profile menu, and localStorage session
    await expect(page).toHaveURL(urls.HOME_PAGE, { timeout: env.timeouts.navigation });
    await expect(page).toHaveTitle(messages.HOME_PAGE_TITLE);
    await expect(headerNav.profileMenuButton).toContainText(username);

    const authState = await loginPage.getAuthStorageState();
    expect(authState.loggedIn).toBe('true');
    expect(authState.username).toBe(username);
  });

  for (const acceptedUsername of ['test', 'test@pk', 'demo', 'admin']) {
    test(`TC-LOGIN-002: Accepted demo username "${acceptedUsername}" authenticates successfully`, async ({
      page,
      loginPage,
      headerNav,
      loginData,
      urls,
      messages,
      env,
    }) => {
      await attachAllureMetadata({
        tmsId: 'TC-LOGIN-002',
        story: 'Accepted Account Data-Driven Login',
        severity: 'critical',
      });

      const { password } = loginData.VALID_USER;

      // 1. Navigate to login page and sign in with accepted demo username
      await loginPage.navigate();
      await loginPage.login(acceptedUsername, password);

      // 2. Verify Home page redirect and active profile username
      await expect(page).toHaveURL(urls.HOME_PAGE, { timeout: env.timeouts.navigation });
      await expect(page).toHaveTitle(messages.HOME_PAGE_TITLE);
      await expect(headerNav.profileMenuButton).toContainText(acceptedUsername);
    });
  }

  test('TC-LOGIN-004: Invalid password shows inline error message and blocks login', async ({
    page,
    loginPage,
    loginData,
    urls,
    messages,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-LOGIN-004',
      story: 'Invalid Credentials Handling',
      severity: 'critical',
    });

    const { username, password } = loginData.INVALID_USER;

    // 1. Navigate to login page and attempt login with wrong password
    await loginPage.navigate();
    await loginPage.login(username, password);

    // 2. Verify user remains on login page with error banner and no session
    await expect(page).toHaveURL(urls.LOGIN_PAGE);
    await expect(loginPage.getErrorBanner(messages.INVALID_CREDENTIALS)).toBeVisible();

    const authState = await loginPage.getAuthStorageState();
    expect(authState.loggedIn).toBeNull();
  });

  test('TC-LOGIN-005: Unregistered username shows invalid credentials error message', async ({
    page,
    loginPage,
    loginData,
    urls,
    messages,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-LOGIN-005',
      story: 'Invalid Credentials Handling',
      severity: 'normal',
    });

    const { username, password } = loginData.UNKNOWN_USER;

    // 1. Attempt login with unregistered valid-length username
    await loginPage.navigate();
    await loginPage.login(username, password);

    // 2. Verify invalid credentials banner and unauthenticated state
    await expect(page).toHaveURL(urls.LOGIN_PAGE);
    await expect(loginPage.getErrorBanner(messages.INVALID_CREDENTIALS)).toBeVisible();
  });

  const shortUsernameCases = [
    { label: 'two-character username', key: 'SHORT_USERNAME' },
    { label: 'whitespace-only username', key: 'WHITESPACE_USERNAME' },
  ];

  for (const { label, key } of shortUsernameCases) {
    test(`TC-LOGIN-006: Boundary validation rejects ${label}`, async ({
      page,
      loginPage,
      loginData,
      urls,
      messages,
    }) => {
      await attachAllureMetadata({
        tmsId: 'TC-LOGIN-006',
        story: 'Field Boundary Validation',
        severity: 'normal',
      });

      // 1. Attempt login with short or whitespace-only username
      await loginPage.navigate();
      await loginPage.login(loginData[key].username, loginData.VALID_USER.password);

      // 2. Verify minimum username length validation message
      await expect(page).toHaveURL(urls.LOGIN_PAGE);
      await expect(loginPage.getErrorBanner(messages.USERNAME_MIN_LENGTH)).toBeVisible();
    });
  }

  test('TC-LOGIN-007: Password below 4 characters shows minimum length validation message', async ({
    page,
    loginPage,
    loginData,
    urls,
    messages,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-LOGIN-007',
      story: 'Field Boundary Validation',
      severity: 'normal',
    });

    // 1. Enter valid username and 3-character password
    await loginPage.navigate();
    await loginPage.login(loginData.VALID_USER.username, loginData.SHORT_PASSWORD.password);

    // 2. Verify minimum password length validation message
    await expect(page).toHaveURL(urls.LOGIN_PAGE);
    await expect(loginPage.getErrorBanner(messages.PASSWORD_MIN_LENGTH)).toBeVisible();
  });

  const requiredFieldCases = [
    { label: 'blank username and blank password', profile: 'EMPTY_CREDENTIALS', missingField: 'username' },
    { label: 'blank username with valid password', profile: 'EMPTY_USERNAME', missingField: 'username' },
    { label: 'valid username with blank password', profile: 'EMPTY_PASSWORD', missingField: 'password' },
  ];

  for (const { label, profile, missingField } of requiredFieldCases) {
    test(`TC-LOGIN-008: HTML5 required validation blocks submission for ${label}`, async ({
      page,
      loginPage,
      loginData,
      urls,
    }) => {
      await attachAllureMetadata({
        tmsId: 'TC-LOGIN-008',
        story: 'Required Field Validation',
        severity: 'normal',
      });

      const creds =
        profile === 'EMPTY_USERNAME'
          ? { username: loginData.EMPTY_USERNAME.username, password: loginData.VALID_USER.password }
          : profile === 'EMPTY_PASSWORD'
            ? { username: loginData.VALID_USER.username, password: loginData.EMPTY_PASSWORD.password }
            : loginData.EMPTY_CREDENTIALS;

      // 1. Submit form with missing required field(s)
      await loginPage.navigate();
      await loginPage.login(creds.username, creds.password);

      // 2. Verify browser constraint validation prevented navigation
      await expect(page).toHaveURL(urls.LOGIN_PAGE);
      const validity = await loginPage.getFieldValidationState(missingField);
      expect(validity.valueMissing).toBe(true);
      expect(validity.validationMessage.length).toBeGreaterThan(0);
    });
  }

  test('TC-LOGIN-009: Pressing Enter in password field submits login form', async ({
    page,
    loginPage,
    loginData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-LOGIN-009',
      story: 'Keyboard Accessibility',
      severity: 'normal',
    });

    const { username, password } = loginData.VALID_USER;

    // 1. Enter credentials and press Enter inside password field
    await loginPage.navigate();
    await loginPage.enterUsername(username);
    await loginPage.enterPassword(password);
    await loginPage.submitWithEnter();

    // 2. Verify successful navigation to Home page
    await expect(page).toHaveURL(urls.HOME_PAGE, { timeout: env.timeouts.navigation });
    await expect(page).toHaveTitle(messages.HOME_PAGE_TITLE);
  });

  test('TC-LOGIN-011: Authenticated user visiting /login redirects to Home', async ({
    authenticatedPage,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-LOGIN-011',
      story: 'Authenticated Route Redirect',
      severity: 'normal',
    });

    // 1. Navigate to /login while already authenticated via fixture
    await authenticatedPage.goto(urls.LOGIN_PAGE, { timeout: env.timeouts.navigation });

    // 2. Verify automatic redirect back to Home
    await expect(authenticatedPage).toHaveURL(urls.HOME_PAGE, { timeout: env.timeouts.navigation });
    await expect(authenticatedPage).toHaveTitle(messages.HOME_PAGE_TITLE);
  });

  test('TC-LOGIN-012: Unauthenticated direct access to /profile redirects to /login', async ({
    page,
    loginPage,
    urls,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-LOGIN-012',
      story: 'Protected Route Access Control',
      severity: 'critical',
    });

    // 1. Navigate directly to protected profile route without logging in
    await page.goto(urls.PROFILE_PAGE, { timeout: env.timeouts.navigation });

    // 2. Verify redirect to Login page and visible login form
    await expect(page).toHaveURL(urls.LOGIN_PAGE, { timeout: env.timeouts.navigation });
    await expect(loginPage.usernameTextbox).toBeVisible();
  });

  test('TC-LOGIN-013: End-to-End Login, Profile menu verification, and Logout lifecycle @smoke', async ({
    page,
    loginPage,
    headerNav,
    loginData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-LOGIN-013',
      story: 'Login & Logout Lifecycle',
      severity: 'blocker',
    });

    const { username, password } = loginData.VALID_USER;

    // 1. Sign in via Login page
    await loginPage.navigate();
    await loginPage.login(username, password);
    await expect(page).toHaveURL(urls.HOME_PAGE, { timeout: env.timeouts.navigation });

    // 2. Open Profile menu and verify active user greeting
    await headerNav.openProfileMenu();
    await expect(headerNav.getProfileGreeting(username)).toBeVisible();

    // 3. Click Logout and verify session teardown + redirect to /login
    await headerNav.logout();
    await expect(page).toHaveURL(urls.LOGIN_PAGE, { timeout: env.timeouts.navigation });
    await expect(page).toHaveTitle(messages.LOGIN_PAGE_TITLE);

    const authState = await loginPage.getAuthStorageState();
    expect(authState.loggedIn).toBeNull();
    expect(authState.username).toBeNull();

    // 4. Confirm protected route access is blocked after logout
    await page.goto(urls.PROFILE_PAGE, { timeout: env.timeouts.navigation });
    await expect(page).toHaveURL(urls.LOGIN_PAGE, { timeout: env.timeouts.navigation });
  });

  test('TC-LOGIN-014: Script-like special character payload fails safely without errors', async ({
    page,
    loginPage,
    loginData,
    urls,
    messages,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-LOGIN-014',
      story: 'Input Sanitization & Edge Cases',
      severity: 'normal',
    });

    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    // 1. Attempt login with script-tag string
    await loginPage.navigate();
    await loginPage.login(loginData.SPECIAL_CHAR_USER.username, loginData.SPECIAL_CHAR_USER.password);

    // 2. Verify safe error banner, unauthenticated state, and zero JS exceptions
    await expect(page).toHaveURL(urls.LOGIN_PAGE);
    await expect(loginPage.getErrorBanner(messages.INVALID_CREDENTIALS)).toBeVisible();
    expect(pageErrors).toEqual([]);
  });
});
