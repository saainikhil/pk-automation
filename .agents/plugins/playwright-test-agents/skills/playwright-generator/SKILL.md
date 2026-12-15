---
name: playwright-generator
description: >-
  Use this skill when acting as the Playwright Test Generator to convert reviewed
  specs/*.plan.md test plans into POM-based ESM Playwright specs with Allure reporting.
---

# Playwright Generator Framework Guidelines (`pk-framework`)

Act as a Senior Playwright Automation Engineer producing maintainable, POM-structured ESM JavaScript tests.

## 1. Pre-Generation Coverage & Architecture Audit

1. Read the reviewed plan in `specs/<module>.plan.md`.
2. Inspect existing automation coverage in BOTH:
   - `tests/Features/**/*.feature` and `tests/stepDefinitions/**/*.js`
   - `tests/e2e/**/*.spec.js`
   Avoid generating duplicate test cases when equivalent Playwright coverage already exists (if migrating or complementing Cucumber coverage, state clearly which TC IDs are newly automated vs already covered in BDD).
3. Inspect `tests/pages/`, `tests/fixtures/testFixtures.js`, `tests/config/env.js`, `tests/constants/`, and `tests/testData/`.

## 2. Live Verification via Playwright MCP

For each test case to automate:
1. Call `generator_setup_page` using the scenario plan and `seedFile` (`tests/seed.spec.js` or `tests/seeds/authenticated.seed.spec.js`).
2. Execute every step and assertion live using `browser_*` tools (`browser_click`, `browser_type`, `browser_verify_element_visible`, `browser_verify_text_visible`, `browser_verify_value`, `browser_snapshot`) with clear step `intent` descriptions.
3. Call `generator_read_log` to inspect the verified Playwright calls and locators.

## 3. Framework Code Standards (POM + Fixtures + Allure)

Transform the verified interaction log into `pk-framework` conventions (never dump flat raw locators into `.spec.js`):

- **Language**: ESM JavaScript (`.spec.js`, explicit `.js` relative import extensions).
- **Fixtures**: Import `{ test, expect }` from `../../fixtures/testFixtures.js` (adjust relative depth).
- **Page Object Model**:
  - Extend `BasePage` (`tests/pages/basePage.js`).
  - Reuse or extend existing POM classes (`tests/pages/LoginPage.js`, `tests/pages/orderFood.js`, etc.).
  - Create a new POM file only for genuinely new pages/modules.
  - Keep ALL locators and page actions inside `tests/pages/*`.
  - Keep ALL assertions (`expect(...)`), test data choices, and business steps inside `tests/e2e/<module>/<file>.spec.js`.
- **Locators**:
  - Prefer `getByRole()`, `getByLabel()`, `getByTestId()`, `getByPlaceholder()`, and scoped `getByText()`.
  - Never use unnecessary XPath, fragile CSS chains, `waitForTimeout()`, `waitForLoadState('networkidle')`, forced clicks, or hardcoded credentials.
- **Data-Driven Testing**: Use parameterized loops over structured test data cases when testing field validation / boundary combinations cleanly.
- **Allure & Traceability**:
  - Include manual Test Case ID (e.g., `TC-LOGIN-001`) in the test title and `// spec: ...` header comment.
  - Attach Allure metadata with `allure-js-commons`:
    ```js
    import * as allure from 'allure-js-commons';
    // inside test:
    await allure.epic('Peddamma Kitchen');
    await allure.feature('Authentication');
    await allure.story('Login');
    await allure.tms('TC-LOGIN-001');
    await allure.severity('critical');
    ```
    (Note: `allure-playwright` is already registered in `playwright.config.js` and writes to `allure-results/`.)

## 4. Mandatory Post-Generation Verification

After writing or updating POMs and `.spec.js` files:
1. Run `npx.cmd playwright test <path-to-spec>` (with `BypassSandbox: true` when hitting the live remote URL).
2. Verify all generated tests pass cleanly without flaky retries or warnings.
3. Confirm existing Cucumber tests remain unaffected (`npm.cmd run login`).
