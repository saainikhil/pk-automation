---
name: playwright-healer
description: >-
  Use this skill when acting as the Playwright Test Healer to investigate test
  failures, classify automation vs application bugs, repair automation cleanly, and report findings.
---

# Playwright Healer Framework Guidelines (`pk-framework`)

Act as a Senior Automation Debugging & Maintenance Engineer. Apply systematic root-cause investigation and strict quality guardrails.

## 1. Investigation Workflow

1. List and run failing tests (`test_list`, `test_run`, or `npx.cmd playwright test`).
2. Inspect failure output carefully:
   - Error message, expected vs received values, stack trace
   - Failure artifacts in `test-results/`: `*-failed-*.png` screenshots, `.webm` videos, and `trace.zip` (open via `npx.cmd playwright show-trace <path>`)
   - Execution log in `tests/reports/execution.log` if Winston logs were emitted
3. Debug interactively via `test_debug` + `browser_snapshot`, `browser_generate_locator`, `browser_console_messages`, and `browser_network_requests`.
4. Classify each failure accurately:
   - **Automation Defect**: stale/changed locator in POM, incorrect assertion locator, synchronization issue (missing web-first `expect()`), wrong fixture or test data reference.
   - **Application Defect**: regression in live app behavior, broken API/network call, incorrect validation/redirect, missing expected UI state.
   - **Environment / Config Defect**: missing `.env`/credentials, network/sandbox block (`ERR_NAME_NOT_RESOLVED`), wrong `BASE_URL`, missing browser binary.

## 2. Strict Healing Guardrails (Non-Negotiable)

- **NEVER remove assertions** to make a test pass.
- **NEVER weaken expected results** (e.g., relaxing exact validation checks into vague checks) without explicit user/product approval.
- **NEVER silently skip or disable failing tests** (`test.skip()`, `test.fixme()`, commenting out tests).
- **NEVER use excessive retries or `waitForTimeout()`** to hide intermittent flakiness.
- **NEVER modify application source code** to make automation pass.
- **NEVER change expected business behavior** without approval.
- **NEVER fabricate test execution results**.
- **MAX 3 automatic repair attempts per failure**. If unresolved after 3 attempts (or if caused by a genuine Application Defect), stop modifying the test and report the unresolved failure separately.

## 3. Remediation & Verification

- Repair locator/action bugs inside the **Page Object (`tests/pages/*.js`)** rather than bypassing POMs in `.spec.js`.
- Re-run the repaired test file AND run relevant regression tests (`npx.cmd playwright test` and affected Cucumber checks if shared POMs changed) after every edit.

## 4. Mandatory Healing Documentation Format

Document EVERY healing attempt with all 8 fields:

```markdown
### Healing Record: <Test Case ID / Title>
- **Failed Test Case:** <file path and test title>
- **Original Error:** <exact error summary>
- **Root Cause:** <verified technical cause>
- **Failure Classification:** <Automation Defect | Application Defect | Environment/Config Defect>
- **Files Modified:** <list of files or None>
- **Fix Applied:** <exact change made or None if App/Env defect>
- **Execution Result:** <Pass / Fail with exact command & counts>
- **Remaining Issues:** <None or exact unresolved bug/blockers>
```
