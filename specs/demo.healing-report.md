# Healing Report — Healer Demo Suite (`tests/e2e/demo/healer-demo.spec.js`)

**Date:** 2026-12-15  
**Target Suite:** `tests/e2e/demo/healer-demo.spec.js`  
**Healer Agent Policy:** Strict Healing Guardrails (`AGENTS.md` Section 5)

---

### Healing Record: `DEMO-HEALER-001` (Resolved — Automation Defect)
- **Failed Test Case:** `tests/e2e/demo/healer-demo.spec.js` — `DEMO-HEALER-001: Verify Cart heading with intentionally incorrect locator`
- **Original Error:** `Error: expect(locator).toBeVisible() failed — Locator: getByTestId('incorrect-cart-heading'), Expected: visible, Timeout: 10000ms, Error: element(s) not found` at `tests/e2e/demo/healer-demo.spec.js:25`
- **Root Cause:** Inspected `test-results/e2e-demo-healer-demo-Heale-f6606-ntionally-incorrect-locator-chromium/error-context.md`, `test-failed-1.png`, and the live `/cart` page via Playwright MCP (`test_debug` + `browser_snapshot`). The spec intentionally queried a nonexistent `data-testid="incorrect-cart-heading"`, whereas on an empty `/cart` page the live DOM renders `heading "Your cart is empty" [level=2]` inside `getByTestId('empty-cart')`, which is already encapsulated in `CartPage.emptyCartHeading` (`this.emptyCartContainer.getByRole('heading', { level: 2 })`).
- **Failure Classification:** `Automation Defect`
- **Original Code:**
```js
  test('DEMO-HEALER-001: Verify Cart heading with intentionally incorrect locator', async ({
    authenticatedPage,
    headerNav,
    urls,
    env,
  }) => {
    ...
    // 2. Intentionally incorrect locator for the Cart heading to demonstrate Healer diagnosis
    const intentionalWrongHeading = authenticatedPage.getByTestId('incorrect-cart-heading');
    await expect(intentionalWrongHeading).toBeVisible();
  });
```
- **Corrected Code:**
```js
  test('DEMO-HEALER-001: Verify Cart heading with intentionally incorrect locator', async ({
    authenticatedPage,
    headerNav,
    cartPage,
    urls,
    env,
  }) => {
    ...
    // 2. Verify the empty Cart heading via CartPage POM (getByTestId('empty-cart').getByRole('heading', { level: 2 }))
    await expect(cartPage.emptyCartHeading).toBeVisible();
  });
```
- **Files Modified:** `tests/e2e/demo/healer-demo.spec.js` (and created `specs/demo.healing-report.md`). No existing POMs, `cart.spec.js`, or unrelated files were modified.
- **Fix Applied:** Replaced the intentionally invalid `authenticatedPage.getByTestId('incorrect-cart-heading')` locator with the `cartPage` fixture's `cartPage.emptyCartHeading` (`getByTestId('empty-cart').getByRole('heading', { level: 2 })`), preserving the `toBeVisible()` assertion (attempt 1 of 3).
- **Execution Result:** **PASSED** (`1 passed (13.2s)` via Playwright MCP `test_run` on `tests/e2e/demo/healer-demo.spec.js`). *(Note: running `npx.cmd playwright test` inside the restricted shell sandbox fails earlier on `page.goto` with `net::ERR_NAME_NOT_RESOLVED` due to sandbox network isolation; verified against the live app via Playwright MCP `test_run`.)*
- **Remaining Issues:** None.
