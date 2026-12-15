# Healing Report — Login & Authentication Suite (`specs/login.plan.md`)

**Date:** 2026-12-15  
**Target Suite:** `tests/e2e/login/login.spec.js`  
**Healer Agent Policy:** Strict Healing Guardrails (`AGENTS.md` Section 5)

---

### Healing Record 1: `TC-LOGIN-013` (Resolved — Automation Defect)
- **Failed Test Case:** `tests/e2e/login/login.spec.js` — `TC-LOGIN-013: End-to-End Login, Profile menu verification, and Logout lifecycle @smoke`
- **Original Error:** `Error: locator.click: Test timeout of 60000ms exceeded. Call log: - waiting for getByRole('menu').getByRole('button', { name: 'Logout' })` at `tests/pages/HeaderNav.js:28`
- **Root Cause:** The Logout item inside the desktop `Profile menu` (`role="menu"`) uses ARIA role `menuitem` (`menuitem "Logout"`), not `button`. The initial Page Object locator queried `getByRole('button', { name: 'Logout' })`.
- **Failure Classification:** `Automation Defect`
- **Files Modified:** `tests/pages/HeaderNav.js`
- **Fix Applied:** Updated `this.logoutButton` in `HeaderNav` constructor from `this.profileMenu.getByRole('button', { name: 'Logout' })` to `this.profileMenu.getByRole('menuitem', { name: 'Logout' })` (attempt 1 of 3).
- **Execution Result:** **PASSED** (`1 passed (5.2s)` via `npx.cmd playwright test tests/e2e/login/login.spec.js -g "TC-LOGIN-013"`, verified in full suite re-run as well).
- **Remaining Issues:** None.

---

### Healing Record 2: `TC-LOGIN-011` (Unresolved — Application Defect / Unspecified Requirement)
- **Failed Test Case:** `tests/e2e/login/login.spec.js` — `TC-LOGIN-011: Authenticated user visiting /login redirects to Home`
- **Original Error:** `Error: expect(page).toHaveURL(expected) failed — Expected: "https://peddammaskitchen.netlify.app/", Received: "https://peddammaskitchen.netlify.app/login" (Timeout: 30000ms)` at `tests/e2e/login/login.spec.js:263`
- **Root Cause:** Debugged via Playwright MCP `test_debug`, `browser_snapshot`, `browser_evaluate`, and `browser_console_messages` (0 console errors). When an authenticated user (`localStorage.pk_logged_in === "true"`, `pk_username === "test"`) navigates directly to `/login`, the application renders the authenticated navbar (`Profile menu: test`) AND simultaneously displays the unauthenticated `Log In` form without redirecting to `/`.
- **Failure Classification:** `Application Defect` (missing authenticated route guard on `/login`, or unverified product behavior).
- **Files Modified:** None (strictly preserved assertions; did NOT add `test.skip()` / `test.fixme()`, did NOT weaken expected URL assertion, did NOT modify application code).
- **Fix Applied:** None — escalated for product/QA decision.
- **Execution Result:** **FAILED** (reproduced consistently across initial run and `test_debug`). Full failure evidence captured in `test-results/`, Playwright HTML report, and `allure-results/`.
- **Remaining Issues:** Requires product confirmation on whether `/login` should redirect authenticated users to `/` (application bug fix needed) or intentionally allow switching accounts while logged in (if confirmed, update `specs/login.plan.md` and `TC-LOGIN-011` with approval).
