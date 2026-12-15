---
name: agentic-qa-workflow
description: >-
  Use this skill to run or orchestrate the complete Playwright AI Test Agents
  workflow (Planner -> Review -> Generator -> Execution -> Healer -> Allure QA Review).
---

# Complete Agentic Testing Workflow (`pk-framework`)

This workflow connects manual QA planning, POM-based test generation, execution, healing, and Allure reporting while preserving human review gates and CI/CD safety.

## End-to-End Pipeline

1. **Application Requirements & Existing Coverage Audit**
   - Review feature scope, `tests/constants/urls.js`, `tests/Features/*.feature`, and `tests/e2e/**/*.spec.js`.
2. **Planner Agent** (`playwright-test-planner`)
   - Setup page via `tests/seed.spec.js` (unauthenticated) or `tests/seeds/authenticated.seed.spec.js` (authenticated).
   - Explore live application via Playwright MCP and save structured 12-field test plan to `specs/<module>.plan.md`.
3. **Human Test Plan Review Gate**
   - Review `specs/<module>.plan.md` for scope, assumptions, unverified scenarios, and automation priority before writing code.
4. **Generator Agent** (`playwright-test-generator`)
   - Verify locators live via `generator_setup_page` + `browser_*` + `generator_read_log`.
   - Extend/create POMs in `tests/pages/`, reuse `tests/fixtures/testFixtures.js`, and write `tests/e2e/<module>/<suite>.spec.js` with Allure metadata and TC ID traceability.
5. **Playwright Test Execution**
   - Run `npx.cmd playwright test tests/e2e/<module>` (or `npm.cmd run pw:test`).
6. **Failure Analysis & Healer Agent** (`playwright-test-healer`) — *if failures occur*
   - Inspect traces/screenshots/videos/logs, classify Automation vs Application vs Environment defect.
   - Apply up to 3 justified POM/test fixes (strictly obeying healing guardrails) and document every attempt.
7. **Re-Execution & Regression**
   - Re-run fixed Playwright specs + existing Cucumber suite (`npm.cmd run login` / `npm.cmd run smoke`).
8. **Allure & Playwright Reporting**
   - Generate Allure report: `npm.cmd run allure:generate` (from shared `allure-results/`).
   - Open Playwright HTML report: `npm.cmd run pw:report`.
9. **Final QA Review**
   - Verify traceability, zero skipped/weakened assertions, clean diff, and no exposed secrets.

## Execution Modes

- **Independent Execution**: Invoke `playwright-test-planner`, `playwright-test-generator`, or `playwright-test-healer` individually in Antigravity (via subagent / agent selector) or VS Code Chat (`#playwright-test-planner`, `#playwright-test-generator`, `#playwright-test-healer`).
- **Sequential Chaining**:
  - In Antigravity: Ask the main coordinator agent to run `agentic-qa-workflow` sequentially (`Planner -> pause for plan review -> Generator -> Execute -> Healer -> Allure`).
  - In VS Code Copilot: Use `.github/prompts/playwright-test-coverage.prompt.md` or run `.github/prompts/playwright-test-{plan,generate,heal}.prompt.md` sequentially.

## CI/CD Guardrail

Standard CI regression executes `npx playwright test` and `npm test` **deterministically without AI agents**. Never run autonomous code modification or self-healing inside CI/CD without explicit approval.
