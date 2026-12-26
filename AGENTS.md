# Repository Agent Instructions (`pk-framework`)

This repository is a hybrid web test automation framework for **Peddamma's Kitchen** (`https://peddammaskitchen.netlify.app`) using:
- **Existing BDD Suite**: `@cucumber/cucumber` (`tests/Features/`, `tests/stepDefinitions/`, `tests/hooks/`) with `allure-cucumberjs`
- **Playwright Test & AI Test Agents Suite**: `@playwright/test` (`tests/e2e/**/*.spec.js`, `tests/seed.spec.js`, `tests/seeds/*.spec.js`) with `allure-playwright` and `playwright-report`

All AI coding assistants and Playwright Test Agents (`playwright-test-planner`, `playwright-test-generator`, `playwright-test-healer`) MUST follow these repository standards.

---

## 1. Language, Module System, and Directory Conventions

- **Language**: JavaScript (ES Modules — `"type": "module"` in `package.json`). Do NOT introduce TypeScript `.ts` files unless the project migrates to TypeScript.
- **Imports**: Always include `.js` extensions on relative imports and use `with { type: 'json' }` for JSON data imports.
- **Directory Layout**:
  - `tests/config/env.js` — Environment configuration and credential lookup (`.env` / `process.env` first, `tests/testData/*.json` fallback).
  - `tests/constants/` — URL constants (`urls.js`) and expected message constants (`messages.js`).
  - `tests/fixtures/testFixtures.js` — Custom Playwright Test fixtures (`env`, `urls`, `loginData`, `loginPage`, `authenticatedPage`).
  - `tests/pages/` — Page Object Model classes (`BasePage` in `basePage.js`, `LoginPage.js`, `orderFood.js`, etc.).
  - `tests/testData/` — JSON test data separated from test logic.
  - `tests/utils/Logger.js` — Winston logger (writes console + `tests/reports/execution.log`).
  - `tests/seed.spec.js` — Primary unauthenticated seed test (Login page).
  - `tests/seeds/authenticated.seed.spec.js` — Authenticated seed test (Home page via `authenticatedPage` fixture).
  - `tests/e2e/<module>/*.spec.js` — Playwright Test automation scripts generated from `specs/` test plans.
  - `specs/` — Markdown test plans created by the Planner Agent before generating test code.
  - `tests/Features/`, `tests/stepDefinitions/`, `tests/hooks/` — Existing Cucumber BDD framework (preserve intact; never break or delete existing Cucumber scripts).

---

## 2. Page Object Model (POM), Fixtures, and Reusability

- Always inspect `tests/pages/`, `tests/fixtures/testFixtures.js`, `tests/constants/`, and `tests/testData/` before creating any new file.
- **Do NOT duplicate** existing page objects, fixtures, URL constants, or utilities. Extend existing POM classes or `testFixtures.js` when new capabilities are needed.
- **Separation of concerns**:
  - Page objects (`tests/pages/*.js`) encapsulate locators and reusable user actions/queries.
  - Test files (`tests/e2e/**/*.spec.js`) own test scenarios, test data selection, Allure metadata/steps, and business assertions (`expect(...)`).
- Import `{ test, expect }` from `../../fixtures/testFixtures.js` (adjusting relative path by depth) in generated `.spec.js` files rather than bypassing custom fixtures.

---

## 3. Locator, Synchronization, and Security Standards

- **Preferred locators** (in priority order):
  1. `getByRole()`
  2. `getByLabel()`
  3. `getByTestId()`
  4. `getByPlaceholder()`
  5. `getByText()` (scoped when ambiguous)
- **Prohibited patterns**:
  - No brittle CSS chains or unnecessary XPath.
  - No `page.waitForTimeout()`, arbitrary sleeps, or `waitForLoadState('networkidle')`.
  - No `test.only`, excessive retries to mask flakiness, or `{ force: true }` clicks unless technically justified and documented.
  - No hardcoded credentials or secrets in test specs or page objects — use `env.getCredentials()` or `loginData` fixture.
  - Never log plaintext passwords, tokens, or secrets (`Logger.js` / console).
- **Test independence**: Every test case must run cleanly in isolation and in parallel in any order.

---

## 4. Reporting & Traceability

- Maintain explicit traceability between manual test case IDs in `specs/*.md` and automated tests (e.g., test titles/comments + `allure-js-commons` metadata: `allure.tms()`, `allure.epic()`, `allure.feature()`, `allure.story()`, `allure.severity()`).
- Keep `allure-results/` compatible across both `allure-cucumberjs` and `allure-playwright`.
- Failure artifacts (`screenshot: 'only-on-failure'`, `video: 'retain-on-failure'`, `trace: 'retain-on-failure'`) are configured in `playwright.config.js`.

---

## 5. Strict Healing Guardrails (Override Generic Defaults)

When healing failing Playwright tests:
1. **Never remove assertions** to make tests pass.
2. **Never weaken expected results** or loosen checks without verified requirement approval.
3. **Never silently skip or disable failing tests** (do NOT add `test.skip()` or `test.fixme()` to hide an unresolved or product failure).
4. **Never use excessive retries** to mask intermittent failures.
5. **Never modify application source code** to make automation pass.
6. **Never change expected business behavior** without explicit approval.
7. **Never fabricate test execution results** — only report observed CLI/MCP tool output.
8. **Limit automatic repair attempts to 3 per failure**; report unresolved failures and genuine application bugs separately with full root-cause evidence.

---

## 6. Official Agent Definitions & Upgrade Safety

- Official upstream Playwright definitions for VS Code / Copilot reside in `.github/agents/*.agent.md`, `.github/prompts/*.prompt.md`, and `.vscode/mcp.json` (generated via `npx playwright init-agents --loop=vscode --prompts`). Do not hand-edit those files with project-specific rules so future `npx playwright init-agents` upgrades remain clean.
- Antigravity-native agents, skills, and MCP configuration live separately in `.agents/plugins/playwright-test-agents/` alongside this root `AGENTS.md`.

## AI Agent Protection Rules

- Do not delete or rename files inside .agents/.
- Do not modify Playwright agent configurations without approval.
- Preserve Planner, Generator and Healer skills.
- Preserve MCP and plugin configurations.
- Ask for approval before removing framework components.