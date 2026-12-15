# Test Plan: Login & Authentication Module (`Peddamma's Kitchen`)

**Seed (Unauthenticated):** `tests/seed.spec.js`  
**Seed (Authenticated):** `tests/seeds/authenticated.seed.spec.js`  
**Target URL:** `https://peddammaskitchen.netlify.app/login`  
**Prepared By:** Playwright Test Planner Agent  

---

## 1. Application Overview & Live Exploration Summary

Peddamma's Kitchen is an e-commerce web application hosted at `https://peddammaskitchen.netlify.app`. Live exploration via Playwright Test MCP (`planner_setup_page` + `browser_snapshot`) confirmed the following behavior on the `/login` module:

- **Login Form (`Log In`)**:
  - Username input (`type="text"`, `required=true`, placeholder `"Enter username"`).
  - Password input (`type="password"`, `required=true`, placeholder `"Enter password"`).
  - Submit button (`type="submit"`, accessible name `"Sign In"`).
  - Informational panel listing accepted demo usernames (`test`, `test@pk`, `demo`, `admin`) and demo password.
- **Validation Behavior (Observed Live)**:
  - Blank username or blank password triggers native HTML5 `required` constraint validation (`"Please fill out this field."`) and keeps the user on `/login`.
  - Username shorter than 3 characters (including whitespace-only values like `"   "`) displays inline message `"Username must be at least 3 characters"`.
  - Password shorter than 4 characters (when username ≥ 3 chars) displays inline message `"Password must be at least 4 characters"`.
  - Unrecognized username or wrong password (meeting min lengths) displays inline message `"Invalid username or password"`.
- **Session & Navigation Behavior (Observed Live)**:
  - Valid login stores `pk_logged_in="true"` and `pk_username="<username>"` in browser `localStorage`, then navigates to `/` (`Home | Peddamma’s Kitchen`) displaying the `Profile menu` button with the active username.
  - Refreshing `/` preserves the authenticated session.
  - Visiting `/login` while already authenticated automatically redirects to `/`.
  - Clicking `Profile menu` → `Logout` clears `localStorage` auth keys and redirects to `/login`.
  - Visiting `/profile` while unauthenticated redirects to `/login`.
- **Footer Quick Links & Controls**:
  - Links for `Home`, `Order Food`, `About Us`, `Contact Us`, `Cart`, `My Orders`, `My Profile`, `Bulk Orders`, contact links, social links, and newsletter subscription input/button.

---

## 2. Existing Automation Coverage Audit

Before generating new Playwright scripts, existing coverage in `tests/Features/login.feature` (`@cucumber/cucumber`) was audited:

| Existing Cucumber Scenario | Coverage Status | Gap / Playwright Agent Action |
| :--- | :--- | :--- |
| Successful login with valid credentials (`@smoke`) | Covered in BDD | Add Playwright POM baseline + verify `localStorage` & Profile menu username (`TC-LOGIN-001`) |
| Login fails with invalid password (`@sanity`) | Partial in BDD (URL/form only) | Automate inline error text `"Invalid username or password"` assertion (`TC-LOGIN-004`) |
| Blank username & password / blank username / blank password | Partial in BDD (URL/form only) | Automate HTML5 `required` constraint verification (`TC-LOGIN-008`) |
| Password field masks entered characters | Covered in BDD | Covered in `login.feature`; optional Playwright parity not duplicated unnecessarily |
| Required fields, placeholders, Sign In label, HTTPS | Covered in BDD | Covered in `login.feature` |
| Primary navigation links displayed | Covered in BDD | Covered in `login.feature` |
| Authenticated session persists after refresh | Covered in BDD | Extend with authenticated `/login` redirect, `/profile` guard, and Logout E2E (`TC-LOGIN-011`–`013`) |
| Minimum length / whitespace validation (`< 3` user, `< 4` pass) | **Not covered** | Automate in Playwright (`TC-LOGIN-006`, `TC-LOGIN-007`) |
| Accepted demo accounts & unknown user error | **Not covered** | Automate data-driven in Playwright (`TC-LOGIN-002`, `TC-LOGIN-005`) |

---

## 3. Module Dependencies & Test Data Requirements

- **Dependencies**:
  - Home Page (`/`), Header Navigation (`Profile menu` / `Logout`), and Protected Routes (`/profile`, `/orders`, `/addresses`) depend on `localStorage` authentication state created by `/login`.
- **Test Data Profiles (`tests/config/env.js` & `tests/testData/LoginData.json`)**:
  - `VALID_USER` (overridable via `TEST_USERNAME` / `TEST_PASSWORD` env vars; no hardcoded credentials in test code).
  - `INVALID_USER` (overridable via `TEST_INVALID_PASSWORD` env var).
  - Boundary inputs: 2-char username (`"ab"`), whitespace username (`"   "`), 3-char username (`"abc"`), 3-char password (`"123"`), 4-char invalid password (`"1234"`), unknown valid-length user (`"unknown_user_99"`).

---

## 4. Assumptions & Open Questions (Needs Product Verification)

1. **`[ASSUMPTION - NEEDS PRODUCT VERIFICATION]` `/products` Unauthenticated Access**: Live exploration showed navigating directly to `/products` while unauthenticated loaded `/` (`Home | Peddamma’s Kitchen`) rather than redirecting to `/login`, whereas `/profile` redirected to `/login`. Product owner should confirm whether `/products` is intended to be public/home-redirected or auth-gated.
2. **`[OBSERVED DEFECT / NEEDS PRODUCT VERIFICATION]` Authenticated Access to `/login` (`TC-LOGIN-011`)**: Live verification via Playwright `test_debug` showed that when an authenticated user navigates directly to `/login`, the page stays on `/login` and renders the authenticated `Profile menu` header alongside the `Log In` form instead of redirecting to `/`. Kept `TC-LOGIN-011` active as an unresolved failure pending product confirmation (do not suppress or weaken assertions).
3. **`[ASSUMPTION - NEEDS PRODUCT VERIFICATION]` Client-Side Auth Model**: Authentication state relies solely on `localStorage` (`pk_logged_in`, `pk_username`) without HTTP-only session cookies or backend token verification. Assume this is intentional for the demo static SPA unless backend auth is introduced later.
4. **`[ASSUMPTION - NEEDS PRODUCT VERIFICATION]` Maximum Input Length & Special Characters**: Neither username nor password inputs define a `maxlength` HTML attribute (`maxLength: -1`). Expected upper-bound rejection or sanitization rules are unspecified in requirements.

---

## 5. Detailed Test Cases

### TC-LOGIN-001: Successful login with valid primary credentials
- **Test Case ID:** `TC-LOGIN-001`
- **Module Name:** Authentication / Login
- **Test Scenario:** Valid user authentication redirects to Home and initializes session state
- **Test Case Title:** Successful login with valid credentials redirects to Home and displays user profile menu
- **Description:** Verify a valid user can sign in from `/login`, is redirected to `/`, sees the Home title and Profile menu with username, and receives `localStorage` session markers.
- **Priority:** `P0 (Critical)`
- **Preconditions:** Browser is unauthenticated (`localStorage` empty); user is on `URLS.LOGIN_PAGE`.
- **Test Data:** `env.getCredentials('VALID_USER')`
- **Test Steps:**
  1. Navigate to `/login` using `tests/seed.spec.js` / `loginPage.navigate()`.
  2. Enter valid username into the `"Enter username"` textbox.
  3. Enter valid password into the `"Enter password"` textbox.
  4. Click the `"Sign In"` button.
- **Expected Results:**
  - Browser navigates to `URLS.HOME_PAGE` (`/`).
  - Page title is `"Home | Peddamma’s Kitchen"`.
  - Navigation `Profile menu` button is visible and shows the authenticated username.
  - `localStorage.pk_logged_in` equals `"true"` and `localStorage.pk_username` matches the signed-in username.
- **Test Type:** `Positive / Smoke / Regression`
- **Automation Feasibility:** `Automatable` (High — core Playwright POM + Allure baseline)

---

### TC-LOGIN-002: Data-driven login succeeds for all listed demo usernames
- **Test Case ID:** `TC-LOGIN-002`
- **Module Name:** Authentication / Login
- **Test Scenario:** Accepted demo accounts can authenticate
- **Test Case Title:** Accepted accounts (`test`, `test@pk`, `demo`, `admin`) authenticate successfully
- **Description:** Verify that each accepted account displayed on the login page authenticates cleanly and displays the corresponding username in the Profile menu.
- **Priority:** `P1 (High)`
- **Preconditions:** Browser is unauthenticated on `URLS.LOGIN_PAGE`.
- **Test Data:** Accepted usernames from login page (`test`, `test@pk`, `demo`, `admin`) paired with configured demo password via `env.getCredentials('VALID_USER').password` (or env override).
- **Test Steps:**
  1. Navigate to `/login`.
  2. Enter an accepted username and valid password.
  3. Click `"Sign In"`.
  4. Inspect URL and Profile menu label.
- **Expected Results:**
  - User is redirected to `/` (`Home | Peddamma’s Kitchen`).
  - `Profile menu` button displays the signed-in username.
- **Test Type:** `Positive / Data-Driven / Regression`
- **Automation Feasibility:** `Automatable`

---

### TC-LOGIN-003: Password masking and login form controls verification
- **Test Case ID:** `TC-LOGIN-003`
- **Module Name:** Authentication / Login UI
- **Test Scenario:** Login controls, placeholders, HTTPS, and password masking
- **Test Case Title:** Login form masks password input and displays required controls over HTTPS
- **Description:** Verify security and UI integrity of the login form controls.
- **Priority:** `P1 (High)`
- **Preconditions:** User navigates to `URLS.LOGIN_PAGE`.
- **Test Data:** None
- **Test Steps:**
  1. Navigate to `/login`.
  2. Inspect username field placeholder, password field placeholder and `type` attribute, `"Sign In"` button state, and page protocol.
- **Expected Results:**
  - URL begins with `https://`.
  - Username placeholder is `"Enter username"`; password placeholder is `"Enter password"` with `type="password"`.
  - `"Sign In"` button is visible and enabled.
- **Test Type:** `UI / Security / Smoke`
- **Automation Feasibility:** `Automatable` (Already covered in `tests/Features/login.feature`; do not duplicate unnecessarily)

---

### TC-LOGIN-004: Invalid password shows inline error message and blocks login
- **Test Case ID:** `TC-LOGIN-004`
- **Module Name:** Authentication / Login
- **Test Scenario:** Valid username with wrong password rejects login with feedback
- **Test Case Title:** Login with valid username and invalid password shows "Invalid username or password"
- **Description:** Verify submitting a valid username and incorrect password displays the inline error message and prevents authentication.
- **Priority:** `P0 (Critical)`
- **Preconditions:** Browser is unauthenticated on `URLS.LOGIN_PAGE`.
- **Test Data:** `env.getCredentials('INVALID_USER')`
- **Test Steps:**
  1. Navigate to `/login`.
  2. Enter valid username.
  3. Enter invalid password (`>= 4` chars).
  4. Click `"Sign In"`.
- **Expected Results:**
  - User remains on `URLS.LOGIN_PAGE`.
  - Page displays visible error `"Invalid username or password"`.
  - `localStorage.pk_logged_in` is not `"true"`.
- **Test Type:** `Negative / Sanity / Regression`
- **Automation Feasibility:** `Automatable`

---

### TC-LOGIN-005: Unregistered username shows inline error message
- **Test Case ID:** `TC-LOGIN-005`
- **Module Name:** Authentication / Login
- **Test Scenario:** Unknown username with valid-length password is rejected
- **Test Case Title:** Login with unregistered username shows "Invalid username or password"
- **Description:** Verify an unknown username meeting the minimum 3-character length requirement triggers the invalid credentials message.
- **Priority:** `P1 (High)`
- **Preconditions:** Browser is unauthenticated on `URLS.LOGIN_PAGE`.
- **Test Data:** `username: "unknown_user_99"`, `password: <valid-length dummy password>`
- **Test Steps:**
  1. Navigate to `/login`.
  2. Enter `"unknown_user_99"` in username and a 6+ character password.
  3. Click `"Sign In"`.
- **Expected Results:**
  - User remains on `URLS.LOGIN_PAGE`.
  - Page displays `"Invalid username or password"`.
  - User is not authenticated.
- **Test Type:** `Negative / Regression`
- **Automation Feasibility:** `Automatable`

---

### TC-LOGIN-006: Username minimum length and whitespace-only boundary validation
- **Test Case ID:** `TC-LOGIN-006`
- **Module Name:** Authentication / Field Validation
- **Test Scenario:** Username shorter than 3 non-whitespace characters triggers validation message
- **Test Case Title:** Username boundary values ("ab" and whitespace "   ") show minimum length error
- **Description:** Verify boundary values below the 3-character username threshold (2 characters `"ab"` and whitespace-only `"   "`) show `"Username must be at least 3 characters"`.
- **Priority:** `P1 (High)`
- **Preconditions:** Browser is unauthenticated on `URLS.LOGIN_PAGE`.
- **Test Data:** Boundary inputs `"ab"`, `"   "` with non-empty password
- **Test Steps:**
  1. Navigate to `/login`.
  2. Enter `"ab"` (or `"   "`) in username and a valid-length password.
  3. Click `"Sign In"`.
- **Expected Results:**
  - User remains on `URLS.LOGIN_PAGE`.
  - Page displays `"Username must be at least 3 characters"`.
- **Test Type:** `Negative / Boundary / Field Validation / Regression`
- **Automation Feasibility:** `Automatable`

---

### TC-LOGIN-007: Password minimum length boundary validation
- **Test Case ID:** `TC-LOGIN-007`
- **Module Name:** Authentication / Field Validation
- **Test Scenario:** Password shorter than 4 characters triggers validation message
- **Test Case Title:** Password below 4 characters ("123") shows "Password must be at least 4 characters"
- **Description:** Verify submitting a 3-character password with a valid-length username shows the minimum password length error.
- **Priority:** `P1 (High)`
- **Preconditions:** Browser is unauthenticated on `URLS.LOGIN_PAGE`.
- **Test Data:** `username: "test"`, `password: "123"`
- **Test Steps:**
  1. Navigate to `/login`.
  2. Enter `"test"` in username and `"123"` in password.
  3. Click `"Sign In"`.
- **Expected Results:**
  - User remains on `URLS.LOGIN_PAGE`.
  - Page displays `"Password must be at least 4 characters"`.
- **Test Type:** `Negative / Boundary / Field Validation / Regression`
- **Automation Feasibility:** `Automatable`

---

### TC-LOGIN-008: Blank username and/or password HTML5 required field validation
- **Test Case ID:** `TC-LOGIN-008`
- **Module Name:** Authentication / Field Validation
- **Test Scenario:** Required field attributes prevent empty form submission
- **Test Case Title:** Submitting blank username, blank password, or both fails native required validation
- **Description:** Verify HTML5 `required` constraints block form submission when username, password, or both are empty.
- **Priority:** `P1 (High)`
- **Preconditions:** Browser is unauthenticated on `URLS.LOGIN_PAGE`.
- **Test Data:** `EMPTY_CREDENTIALS`, `EMPTY_USERNAME + VALID_USER.password`, `VALID_USER.username + EMPTY_PASSWORD`
- **Test Steps:**
  1. Navigate to `/login`.
  2. Leave one or both fields blank and click `"Sign In"`.
  3. Inspect field validity (`validity.valueMissing`) and current URL.
- **Expected Results:**
  - Empty required field reports `validity.valueMissing === true` with non-empty `validationMessage`.
  - User remains on `URLS.LOGIN_PAGE`.
- **Test Type:** `Negative / Field Validation / Sanity`
- **Automation Feasibility:** `Automatable`

---

### TC-LOGIN-009: Keyboard Enter key submits login form
- **Test Case ID:** `TC-LOGIN-009`
- **Module Name:** Authentication / Accessibility & Usability
- **Test Scenario:** Pressing Enter inside password field submits login form
- **Test Case Title:** Pressing Enter key in password field logs in valid user
- **Description:** Verify keyboard-only form submission works without clicking `"Sign In"`.
- **Priority:** `P2 (Medium)`
- **Preconditions:** Browser is unauthenticated on `URLS.LOGIN_PAGE`.
- **Test Data:** `env.getCredentials('VALID_USER')`
- **Test Steps:**
  1. Navigate to `/login`.
  2. Fill valid username and valid password.
  3. Press `Enter` in the password input.
- **Expected Results:**
  - Form submits and navigates to `URLS.HOME_PAGE`.
  - User is authenticated.
- **Test Type:** `Positive / Accessibility / Regression`
- **Automation Feasibility:** `Automatable`

---

### TC-LOGIN-010: Session persistence across page reload
- **Test Case ID:** `TC-LOGIN-010`
- **Module Name:** Authentication / Session Management
- **Test Scenario:** Authenticated session survives browser reload
- **Test Case Title:** Authenticated session persists after refreshing the Home page
- **Description:** Verify `localStorage` session remains valid after reloading `/` and user stays logged in.
- **Priority:** `P1 (High)`
- **Preconditions:** Authenticated user on `/` via `authenticatedPage` fixture.
- **Test Data:** `env.getCredentials('VALID_USER')`
- **Test Steps:**
  1. Log in as valid user (`authenticatedPage` fixture).
  2. Reload the page (`page.reload()`).
- **Expected Results:**
  - User stays on `URLS.HOME_PAGE` (`Home | Peddamma’s Kitchen`).
  - `Profile menu` button remains visible.
- **Test Type:** `Integration / Session / Regression`
- **Automation Feasibility:** `Automatable` (Already covered in `tests/Features/login.feature`)

---

### TC-LOGIN-011: Authenticated user visiting /login redirects to Home
- **Test Case ID:** `TC-LOGIN-011`
- **Module Name:** Authentication / Route Guard Integration
- **Test Scenario:** Already logged-in user cannot re-open login form
- **Test Case Title:** Navigating to /login while authenticated redirects automatically to Home
- **Description:** Verify that visiting `/login` in an already authenticated session redirects to `/`.
- **Priority:** `P1 (High)`
- **Preconditions:** Authenticated user session (`tests/seeds/authenticated.seed.spec.js` / `authenticatedPage`).
- **Test Data:** `env.getCredentials('VALID_USER')`
- **Test Steps:**
  1. Start from authenticated Home session.
  2. Navigate to `URLS.LOGIN_PAGE`.
- **Expected Results:**
  - Application redirects back to `URLS.HOME_PAGE` (`/`).
  - Home page title `"Home | Peddamma’s Kitchen"` is displayed.
- **Test Type:** `Integration / Session / Regression`
- **Automation Feasibility:** `Automatable`

---

### TC-LOGIN-012: Unauthenticated direct access to protected /profile redirects to /login
- **Test Case ID:** `TC-LOGIN-012`
- **Module Name:** Authentication / Access Control Integration
- **Test Scenario:** Protected account route enforces login
- **Test Case Title:** Unauthenticated navigation to /profile redirects to /login
- **Description:** Verify direct access to `/profile` without an active session redirects to `/login`.
- **Priority:** `P0 (Critical)`
- **Preconditions:** Browser is unauthenticated (`localStorage` empty).
- **Test Data:** None
- **Test Steps:**
  1. Open `/profile` in an unauthenticated browser context.
- **Expected Results:**
  - Application redirects to `URLS.LOGIN_PAGE` (`/login`).
  - Login form is displayed.
- **Test Type:** `Negative / Security / Integration / Regression`
- **Automation Feasibility:** `Automatable`

---

### TC-LOGIN-013: End-to-End Login, Profile Menu inspection, and Logout flow
- **Test Case ID:** `TC-LOGIN-013`
- **Module Name:** Authentication / End-to-End Lifecycle
- **Test Scenario:** User signs in, opens Profile menu, logs out, and loses protected route access
- **Test Case Title:** Complete Login -> Profile Menu -> Logout clears session and blocks /profile
- **Description:** Verify full authentication lifecycle from login through logout and post-logout route protection.
- **Priority:** `P0 (Critical)`
- **Preconditions:** Browser is unauthenticated on `URLS.LOGIN_PAGE`.
- **Test Data:** `env.getCredentials('VALID_USER')`
- **Test Steps:**
  1. Navigate to `/login` and sign in with valid credentials.
  2. Verify arrival on `/` and open `Profile menu`.
  3. Click `Logout` inside the profile menu.
  4. Inspect URL, `localStorage`, and attempt to visit `/profile`.
- **Expected Results:**
  - User is redirected to `/login` (`Login | Peddamma’s Kitchen`).
  - `localStorage.pk_logged_in` and `localStorage.pk_username` are cleared.
  - Navigating to `/profile` after logout redirects back to `/login`.
- **Test Type:** `End-to-End / Smoke / Regression`
- **Automation Feasibility:** `Automatable`

---

### TC-LOGIN-014: Oversized / long input & special-character edge cases on login form
- **Test Case ID:** `TC-LOGIN-014`
- **Module Name:** Authentication / Edge Cases & Security
- **Test Scenario:** Extreme input lengths and injection-like strings do not crash or grant unauthorized access
- **Test Case Title:** Long string (>256 chars) and special characters in login inputs fail safely `[ASSUMPTION - NEEDS PRODUCT VERIFICATION]`
- **Description:** Verify the login form rejects long/special-character payloads gracefully without uncaught JS exceptions or unauthorized login. (Exact max-length rejection text is unspecified in requirements.)
- **Priority:** `P2 (Medium)`
- **Preconditions:** Browser is unauthenticated on `URLS.LOGIN_PAGE`.
- **Test Data:** 300-char username or `"<script>alert(1)</script>"` with dummy password
- **Test Steps:**
  1. Navigate to `/login`.
  2. Enter `"<script>alert(1)</script>"` and a dummy password; click `"Sign In"`.
  3. Inspect page errors, URL, and error message.
- **Expected Results:**
  - User remains on `/login` with `"Invalid username or password"` and zero uncaught page errors or script execution.
- **Test Type:** `Negative / Boundary / Security`
- **Automation Feasibility:** `Automatable`
