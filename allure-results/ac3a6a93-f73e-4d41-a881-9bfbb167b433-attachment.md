# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\login\login.spec.js >> Login & Authentication Suite >> TC-LOGIN-011: Authenticated user visiting /login redirects to Home
- Location: tests\e2e\login\login.spec.js:247:3

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://peddammaskitchen.netlify.app/"
Received: "https://peddammaskitchen.netlify.app/login"
Timeout:  30000ms

Call log:
  - Expect "toHaveURL" with timeout 30000ms
    61 × unexpected value "https://peddammaskitchen.netlify.app/login"

```

```yaml
- navigation "Main navigation":
  - link "Peddamma's Kitchen — Home":
    - /url: /
    - img "Peddamma's Kitchen logo"
    - text: Peddamma's Kitchen Homemade Andhra Food
  - list:
    - listitem:
      - link "Home":
        - /url: /
    - listitem:
      - link "Order Food":
        - /url: /products
    - listitem:
      - link "About":
        - /url: /about
    - listitem:
      - link "Contact":
        - /url: /contact
  - link "WhatsApp Order":
    - /url: https://wa.me/919876543210
    - text: WhatsApp
  - link "Cart, 0 items":
    - /url: /cart
  - button "Profile menu": test
- main:
  - img "Peddamma's Kitchen Logo"
  - heading "Peddamma’s Kitchen" [level=1]
  - paragraph: Authentic Homemade Andhra Food
  - heading "Log In" [level=2]
  - text: Username
  - textbox "Enter username"
  - text: Password
  - textbox "Enter password"
  - button "Sign In"
  - heading "Accepted Credentials:" [level=3]
  - list:
    - listitem:
      - strong: test
    - listitem:
      - strong: test@pk
    - listitem:
      - strong: demo
    - listitem:
      - strong: admin
  - text: "Password for all users:"
  - strong: test123
- contentinfo:
  - heading "About Us" [level=4]
  - paragraph: Peddamma's Kitchen — Homemade Andhra food prepared with care, tradition and hygiene. 100% natural, no preservatives.
  - text: 🏠 100% Homemade ✅ No Preservatives 🏅 FSSAI Certified
  - heading "Quick Links" [level=4]
  - list:
    - listitem:
      - link "Home":
        - /url: /
    - listitem:
      - link "Order Food":
        - /url: /products
    - listitem:
      - link "About Us":
        - /url: /about
    - listitem:
      - link "Contact Us":
        - /url: /contact
    - listitem:
      - link "🛒 Cart":
        - /url: /cart
    - listitem:
      - link "📦 My Orders":
        - /url: /orders
    - listitem:
      - link "👤 My Profile":
        - /url: /profile
    - listitem:
      - link "Bulk Orders":
        - /url: /bulk-orders
  - heading "Contact" [level=4]
  - paragraph:
    - text: 📞
    - link "+91 98765 43210":
      - /url: tel:+919876543210
  - paragraph:
    - text: 📧
    - link "info@peddammaskitchen.com":
      - /url: mailto:info@peddammaskitchen.com
  - paragraph: 📍 Near Clock Tower, Anantapur, AP – 515001
  - paragraph: "🕐 Mon–Sat: 8:00 AM – 8:00 PM"
  - link "📸 Instagram":
    - /url: "#"
  - link "👍 Facebook":
    - /url: "#"
  - link "💬 WhatsApp":
    - /url: https://wa.me/919876543210
  - heading "Newsletter" [level=4]
  - paragraph: Subscribe for offers, new products and seasonal specials.
  - textbox "Email address for newsletter":
    - /placeholder: Your email address
  - button "Subscribe"
  - paragraph: "FSSAI License: Available on request"
  - text: © 2026 Peddamma's Kitchen. All Rights Reserved.
  - link "Privacy Policy":
    - /url: https://www.example.com/privacy
  - link "Terms of Use":
    - /url: https://www.example.com/terms
  - link "Contact":
    - /url: /contact
- link "WhatsApp Order":
  - /url: https://wa.me/919876543210
  - img "WhatsApp"
```

# Test source

```ts
  163 |     loginData,
  164 |     urls,
  165 |     messages,
  166 |   }) => {
  167 |     await attachAllureMetadata({
  168 |       tmsId: 'TC-LOGIN-007',
  169 |       story: 'Field Boundary Validation',
  170 |       severity: 'normal',
  171 |     });
  172 | 
  173 |     // 1. Enter valid username and 3-character password
  174 |     await loginPage.navigate();
  175 |     await loginPage.login(loginData.VALID_USER.username, loginData.SHORT_PASSWORD.password);
  176 | 
  177 |     // 2. Verify minimum password length validation message
  178 |     await expect(page).toHaveURL(urls.LOGIN_PAGE);
  179 |     await expect(loginPage.getErrorBanner(messages.PASSWORD_MIN_LENGTH)).toBeVisible();
  180 |   });
  181 | 
  182 |   const requiredFieldCases = [
  183 |     { label: 'blank username and blank password', profile: 'EMPTY_CREDENTIALS', missingField: 'username' },
  184 |     { label: 'blank username with valid password', profile: 'EMPTY_USERNAME', missingField: 'username' },
  185 |     { label: 'valid username with blank password', profile: 'EMPTY_PASSWORD', missingField: 'password' },
  186 |   ];
  187 | 
  188 |   for (const { label, profile, missingField } of requiredFieldCases) {
  189 |     test(`TC-LOGIN-008: HTML5 required validation blocks submission for ${label}`, async ({
  190 |       page,
  191 |       loginPage,
  192 |       loginData,
  193 |       urls,
  194 |     }) => {
  195 |       await attachAllureMetadata({
  196 |         tmsId: 'TC-LOGIN-008',
  197 |         story: 'Required Field Validation',
  198 |         severity: 'normal',
  199 |       });
  200 | 
  201 |       const creds =
  202 |         profile === 'EMPTY_USERNAME'
  203 |           ? { username: loginData.EMPTY_USERNAME.username, password: loginData.VALID_USER.password }
  204 |           : profile === 'EMPTY_PASSWORD'
  205 |             ? { username: loginData.VALID_USER.username, password: loginData.EMPTY_PASSWORD.password }
  206 |             : loginData.EMPTY_CREDENTIALS;
  207 | 
  208 |       // 1. Submit form with missing required field(s)
  209 |       await loginPage.navigate();
  210 |       await loginPage.login(creds.username, creds.password);
  211 | 
  212 |       // 2. Verify browser constraint validation prevented navigation
  213 |       await expect(page).toHaveURL(urls.LOGIN_PAGE);
  214 |       const validity = await loginPage.getFieldValidationState(missingField);
  215 |       expect(validity.valueMissing).toBe(true);
  216 |       expect(validity.validationMessage.length).toBeGreaterThan(0);
  217 |     });
  218 |   }
  219 | 
  220 |   test('TC-LOGIN-009: Pressing Enter in password field submits login form', async ({
  221 |     page,
  222 |     loginPage,
  223 |     loginData,
  224 |     urls,
  225 |     messages,
  226 |     env,
  227 |   }) => {
  228 |     await attachAllureMetadata({
  229 |       tmsId: 'TC-LOGIN-009',
  230 |       story: 'Keyboard Accessibility',
  231 |       severity: 'normal',
  232 |     });
  233 | 
  234 |     const { username, password } = loginData.VALID_USER;
  235 | 
  236 |     // 1. Enter credentials and press Enter inside password field
  237 |     await loginPage.navigate();
  238 |     await loginPage.enterUsername(username);
  239 |     await loginPage.enterPassword(password);
  240 |     await loginPage.submitWithEnter();
  241 | 
  242 |     // 2. Verify successful navigation to Home page
  243 |     await expect(page).toHaveURL(urls.HOME_PAGE, { timeout: env.timeouts.navigation });
  244 |     await expect(page).toHaveTitle(messages.HOME_PAGE_TITLE);
  245 |   });
  246 | 
  247 |   test('TC-LOGIN-011: Authenticated user visiting /login redirects to Home', async ({
  248 |     authenticatedPage,
  249 |     urls,
  250 |     messages,
  251 |     env,
  252 |   }) => {
  253 |     await attachAllureMetadata({
  254 |       tmsId: 'TC-LOGIN-011',
  255 |       story: 'Authenticated Route Redirect',
  256 |       severity: 'normal',
  257 |     });
  258 | 
  259 |     // 1. Navigate to /login while already authenticated via fixture
  260 |     await authenticatedPage.goto(urls.LOGIN_PAGE, { timeout: env.timeouts.navigation });
  261 | 
  262 |     // 2. Verify automatic redirect back to Home
> 263 |     await expect(authenticatedPage).toHaveURL(urls.HOME_PAGE, { timeout: env.timeouts.navigation });
      |                                     ^ Error: expect(page).toHaveURL(expected) failed
  264 |     await expect(authenticatedPage).toHaveTitle(messages.HOME_PAGE_TITLE);
  265 |   });
  266 | 
  267 |   test('TC-LOGIN-012: Unauthenticated direct access to /profile redirects to /login', async ({
  268 |     page,
  269 |     loginPage,
  270 |     urls,
  271 |     env,
  272 |   }) => {
  273 |     await attachAllureMetadata({
  274 |       tmsId: 'TC-LOGIN-012',
  275 |       story: 'Protected Route Access Control',
  276 |       severity: 'critical',
  277 |     });
  278 | 
  279 |     // 1. Navigate directly to protected profile route without logging in
  280 |     await page.goto(urls.PROFILE_PAGE, { timeout: env.timeouts.navigation });
  281 | 
  282 |     // 2. Verify redirect to Login page and visible login form
  283 |     await expect(page).toHaveURL(urls.LOGIN_PAGE, { timeout: env.timeouts.navigation });
  284 |     await expect(loginPage.usernameTextbox).toBeVisible();
  285 |   });
  286 | 
  287 |   test('TC-LOGIN-013: End-to-End Login, Profile menu verification, and Logout lifecycle @smoke', async ({
  288 |     page,
  289 |     loginPage,
  290 |     headerNav,
  291 |     loginData,
  292 |     urls,
  293 |     messages,
  294 |     env,
  295 |   }) => {
  296 |     await attachAllureMetadata({
  297 |       tmsId: 'TC-LOGIN-013',
  298 |       story: 'Login & Logout Lifecycle',
  299 |       severity: 'blocker',
  300 |     });
  301 | 
  302 |     const { username, password } = loginData.VALID_USER;
  303 | 
  304 |     // 1. Sign in via Login page
  305 |     await loginPage.navigate();
  306 |     await loginPage.login(username, password);
  307 |     await expect(page).toHaveURL(urls.HOME_PAGE, { timeout: env.timeouts.navigation });
  308 | 
  309 |     // 2. Open Profile menu and verify active user greeting
  310 |     await headerNav.openProfileMenu();
  311 |     await expect(headerNav.getProfileGreeting(username)).toBeVisible();
  312 | 
  313 |     // 3. Click Logout and verify session teardown + redirect to /login
  314 |     await headerNav.logout();
  315 |     await expect(page).toHaveURL(urls.LOGIN_PAGE, { timeout: env.timeouts.navigation });
  316 |     await expect(page).toHaveTitle(messages.LOGIN_PAGE_TITLE);
  317 | 
  318 |     const authState = await loginPage.getAuthStorageState();
  319 |     expect(authState.loggedIn).toBeNull();
  320 |     expect(authState.username).toBeNull();
  321 | 
  322 |     // 4. Confirm protected route access is blocked after logout
  323 |     await page.goto(urls.PROFILE_PAGE, { timeout: env.timeouts.navigation });
  324 |     await expect(page).toHaveURL(urls.LOGIN_PAGE, { timeout: env.timeouts.navigation });
  325 |   });
  326 | 
  327 |   test('TC-LOGIN-014: Script-like special character payload fails safely without errors', async ({
  328 |     page,
  329 |     loginPage,
  330 |     loginData,
  331 |     urls,
  332 |     messages,
  333 |   }) => {
  334 |     await attachAllureMetadata({
  335 |       tmsId: 'TC-LOGIN-014',
  336 |       story: 'Input Sanitization & Edge Cases',
  337 |       severity: 'normal',
  338 |     });
  339 | 
  340 |     const pageErrors = [];
  341 |     page.on('pageerror', (err) => pageErrors.push(err.message));
  342 | 
  343 |     // 1. Attempt login with script-tag string
  344 |     await loginPage.navigate();
  345 |     await loginPage.login(loginData.SPECIAL_CHAR_USER.username, loginData.SPECIAL_CHAR_USER.password);
  346 | 
  347 |     // 2. Verify safe error banner, unauthenticated state, and zero JS exceptions
  348 |     await expect(page).toHaveURL(urls.LOGIN_PAGE);
  349 |     await expect(loginPage.getErrorBanner(messages.INVALID_CREDENTIALS)).toBeVisible();
  350 |     expect(pageErrors).toEqual([]);
  351 |   });
  352 | });
  353 | 
```