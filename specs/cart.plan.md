# Test Plan: Shopping Cart Module (`Peddamma's Kitchen`)

**Seed (Authenticated):** `tests/seeds/authenticated.seed.spec.js`  
**Seed (Unauthenticated):** `tests/seed.spec.js`  
**Target URLs:** `https://peddammaskitchen.netlify.app/`, `https://peddammaskitchen.netlify.app/products`, `https://peddammaskitchen.netlify.app/product/:id`, `https://peddammaskitchen.netlify.app/cart`, `https://peddammaskitchen.netlify.app/checkout`  
**Prepared By:** Playwright Test Planner Agent  

---

## 1. Application Overview & Live Exploration Summary

Live exploration of Peddamma's Kitchen via Playwright Test MCP (`planner_setup_page`, `browser_snapshot`, `browser_click`, `browser_navigate`, `browser_wait_for`, `browser_evaluate`) confirmed the following behavior across the Cart module and its entry points:

- **Cart Architecture (No Drawer/Modal)**:
  - The application uses a dedicated `/cart` route (`Cart | Peddamma’s Kitchen`) rather than a slide-over mini-cart drawer or modal.
  - Clicking `🛒 Add to Cart` keeps the user on the current page, increments the header Cart badge (`data-testid="cart-count-badge"`), updates `localStorage.pk_cart`, and triggers a dismissible `role="alert"` toast (`"<Product Name> added to cart 🛒"`).
  - Cart is reachable when authenticated via header link `data-testid="nav-cart-btn"` (`"Cart, <N> items"`, `/cart`) and footer Quick Links `"🛒 Cart"` (`/cart`).
  - Breadcrumb on `/cart`: `Home` (`/`) › `Cart`.
- **Entry Points to Cart**:
  - **Home Page (`/`, Best Sellers)**: Product cards expose weight toggle buttons (`250g`, `500g`, `1kg` / `500g`), quantity stepper (`−` / `+`), `Buy Now`, and `🛒 Add to Cart` (`data-testid="add-to-cart-<id>"`).
  - **Order Food (`/products`)**: Displays 20 products across 3 paginated pages with search, category tabs, `Veg Only` / `In Stock` toggles, sort dropdown, and identical card controls (`card-qty-inc-<id>`, `add-to-cart-<id>`, `buy-now-<id>`).
  - **Product Detail (`/product/:id`)**: Exposes weight buttons (`detail-weight-<weight>`), quantity stepper (`−` / `+`), `🛒 Add to Cart` (`data-testid="detail-add-cart"`), and `Buy Now`.
  - **Duplicate Add Merging**: Re-adding a product already in `pk_cart` merges into the existing line item and increments its `quantity` instead of creating a duplicate row.
  - **`Buy Now` Bypass Flow**: Clicking `Buy Now` (`data-testid="buy-now-<id>"`) does **not** mutate `localStorage.pk_cart`; it navigates directly to `/checkout?buyNow=<id>&qty=<qty>` while leaving any saved cart intact.
- **Empty Cart State (`/cart`)**:
  - Header shows `link "Cart, 0 items"` with no visible numeric badge.
  - Main area renders `🛒`, heading `"Your cart is empty"`, message `"Looks like you haven't added anything yet. Browse our delicious homemade food!"`, and link `"Start Shopping"` (`data-testid="start-shopping-btn"`, `/products`).
  - `Order Summary` sidebar and `Clear Cart` button are not rendered when empty.
- **Populated Cart UI & Controls (`/cart`)**:
  - Heading: `"Your Cart (<K> item)"` or `"Your Cart (<K> items)"`, counting **distinct SKUs**, whereas the header badge (`cart-count-badge`) displays the **sum of unit quantities** across all items.
  - Each line item (`data-testid="cart-item-<id>"`) shows product image, category, title (plain `<h3>` text, not clickable to `/product/:id`), vegetarian indicator (`🟢 Veg`), remove button (`data-testid="remove-item-<id>"`, `"Remove <Name> from cart"`), quantity stepper (`data-testid="qty-decrease-<id>"`, `data-testid="qty-value-<id>"`, `data-testid="qty-increase-<id>"`), unit math (`₹<price> × <qty>`), and line total (`data-testid="item-total-<id>"`).
  - Footer action row includes `← Continue Shopping` (`data-testid="continue-shopping-btn"`, `/products`) and `Clear Cart` (`data-testid="clear-cart-btn"`).
- **Pricing, Delivery Fee, Tax & Promo Codes (`/cart`)**:
  - `Order Summary` (`data-testid="cart-summary"`) displays:
    - `Subtotal (<K> items)` (`data-testid="cart-subtotal"`), formatted with INR (`₹`) and Indian grouping commas (e.g., `₹1,190`, `₹19,400`).
    - `Delivery Charges` (`data-testid="delivery-charge"`): **`₹49`** when `subtotal < ₹500`, along with prompt `"Add ₹<500 - subtotal> more for FREE delivery"`; **`FREE`** when `subtotal >= ₹500` (verified at exact `₹500` boundary).
    - `Total Amount` (`data-testid="cart-grand-total"`): `subtotal + 49` when `subtotal < 500`, or `subtotal` when `subtotal >= 500`.
    - `Proceed to Checkout →` button (`data-testid="proceed-to-checkout-btn"`) -> navigates to `/checkout` (`Checkout | Peddamma’s Kitchen`).
  - **No Tax / GST row** and **No Promo / Coupon code input** exist on `/cart`.
- **Out-of-Stock Behavior**:
  - Out-of-stock item (`Gutti Vankaya Pickle`, `/product/7`) shows `"Out of Stock"`, `"Est. delivery: Currently unavailable"`, and disables both `Buy Now` and `🛒 Add to Cart` on `/products` and `/product/7` (where alert `"This product is currently out of stock. Check back soon!"` also appears).
- **Persistence, Auth Guards, Storage, Console & Network**:
  - Pure client-side React SPA: zero XHR/fetch network requests triggered by Cart operations; zero console errors or uncaught page errors observed during Cart flows.
  - Persists across page reloads and navigation via `localStorage.pk_cart` (JSON array of `{ product, quantity }`).
  - Navigating directly to `/cart`, `/`, or `/products` while unauthenticated (or clicking footer `🛒 Cart` on `/login`) redirects to `/login`.
  - Malformed JSON in `localStorage.pk_cart` safely falls back to the empty cart UI without crashing.

---

## 2. Existing Automation Coverage Audit

Audited `tests/Features/`, `tests/e2e/`, `tests/pages/`, `tests/constants/`, and `tests/fixtures/`:

| Existing File / Scenario | Coverage Status | Gap / Action Required for Playwright Generator |
| :--- | :--- | :--- |
| `tests/Features/login.feature` & `tests/e2e/login/login.spec.js` | Covers Login/Auth only | No Cart coverage; reuse `authenticatedPage` fixture, `HeaderNav`, `LoginPage`, and `env.getCredentials()` |
| `tests/Features/orderFood.feature` | Stub only (`adding food to the cart and place order` clicks Order Food tab; assertion commented out) | No Cart assertions or scenarios implemented |
| `tests/pages/orderFood.js` | Incomplete legacy stub (references undefined `orderFoodButton` / `buyNowButton`) | Create/extend clean POM classes (`ProductsPage.js`, `CartPage.js`) and update `tests/constants/urls.js`, `messages.js`, and `testFixtures.js` without breaking existing Cucumber files |
| Cart module (`specs/cart.plan.md`) | **0% automated** | Full Playwright E2E/integration/boundary suite to be generated from this plan |

---

## 3. Module Dependencies & Test Data Requirements

- **Module Dependencies**:
  - **Authentication (`LoginPage` / `authenticatedPage`)**: `/`, `/products`, `/product/:id`, `/cart`, and `/checkout` require `localStorage.pk_logged_in === "true"`.
  - **Header Navigation (`HeaderNav`)**: Owns `nav-cart-btn` and `cart-count-badge` synchronization across all authenticated routes.
  - **Products Catalog (`/products` & `/product/:id`)**: Source of product cards, weight toggles, stock flags, and prices (`₹150`–`₹520`, multiples of `₹10`).
  - **Checkout (`/checkout`)**: Consumes `pk_cart` (or `buyNow` query params) into `Cart Summary`.
- **Test Data Requirements (Separate JSON / Fixture Data — Never Hardcode Secrets)**:
  - **Auth Profiles**: `env.getCredentials('VALID_USER')` and `loginData.ACCEPTED_USERNAMES` (`tests/testData/LoginData.json`).
  - **Suggested `tests/testData/CartData.json` Catalog Fixtures (Observed Live)**:
    - `UNDER_THRESHOLD_SINGLE`: `7 Cups Sweet` (`id: "1"`, `price: 320`, `category: "Sweets"`) -> subtotal `₹320`, delivery `₹49`, total `₹369`, remaining for free delivery `₹180`.
    - `NEAR_BOUNDARY_PAIR`: `Mango Pickle` (`id: "2"`, `price: 250`) + `Chekkalu` (`id: "5"`, `price: 240`) -> subtotal `₹490`, delivery `₹49`, total `₹539`, remaining `₹10`.
    - `EXACT_BOUNDARY_PAIR`: `7 Cups Sweet` (`id: "1"`, `price: 320`) + `Karam Podi` (`id: "3"`, `price: 180`) -> subtotal `₹500`, delivery `FREE`, total `₹500`.
    - `SINGLE_ABOVE_THRESHOLD`: `Sweet Box (Assorted)` (`id: "18"`, `price: 520`) -> subtotal `₹520`, delivery `FREE`, total `₹520`.
    - `MULTI_ITEM_HIGH_QTY`: `7 Cups Sweet` (`id: "1"`, `price: 320`) + `Gongura Pickle` (`id: "12"`, `price: 230`).
    - `BUY_NOW_ITEM`: `Boorelu` (`id: "14"`, `price: 300`).
    - `OUT_OF_STOCK_ITEM`: `Gutti Vankaya Pickle` (`id: "7"`, `price: 260`, `Out of Stock`).
    - `CORRUPT_CART_JSON`: `"{invalid_json"`.

---

## 4. Assumptions, Observed Quirks & Open Questions (Needs Product Verification)

1. **`[OBSERVED GAP / NEEDS PRODUCT VERIFICATION]` Weight Variant Selection Not Reflected in Price or Cart Item**: Selecting `500g` or `1kg` on `/` (`7 Cups Sweet`), `/products`, or `/product/1` keeps unit price at `₹320`, stores no `weight` field in `localStorage.pk_cart`, displays no weight on `/cart`, and merges different weights of the same `product.id` into one row (`TC-CART-019`). Confirm whether weight-based pricing and separate line items per weight variant are planned.
2. **`[ASSUMPTION - NEEDS PRODUCT VERIFICATION]` Maximum Quantity Cap**: Neither product cards nor `/cart` enforce a maximum per-item quantity (verified live up to `106` units / `₹19,400`). Confirm whether a max quantity cap (e.g., `10` or `20` per order) is expected (`TC-CART-007`).
3. **`[ASSUMPTION - NEEDS PRODUCT VERIFICATION]` Cart Persistence Across Logout & User Switching**: Logging out clears `pk_logged_in` and `pk_username` but leaves `localStorage.pk_cart` intact; logging in subsequently as a different username (`demo`) displays the previous user's cart items and badge (`TC-CART-020`). Confirm whether `pk_cart` should be cleared on logout or scoped by `pk_username`.
4. **`[ASSUMPTION - NEEDS PRODUCT VERIFICATION]` Absence of Promo/Coupon Codes & Tax Breakdown on `/cart`**: `/cart` (and `/checkout` Step 1 `Cart Summary`) provides no promo/coupon input and no GST/tax breakdown. Confirm whether coupon codes and taxes are intentionally omitted from MVP or belong to Checkout Step 2/3.
5. **`[OBSERVED UI QUIRKS / NEEDS PRODUCT VERIFICATION]` Minor UI Details**:
   - Order Summary renders `"Subtotal (1 items)"` (plural `"items"`) when there is `1` distinct item, while the page heading renders `"Your Cart (1 item)"`.
   - On Out-of-Stock `Gutti Vankaya Pickle` (`/products` and `/product/7`), `Add to Cart` and `Buy Now` are `disabled`, yet `Increase quantity` (`+`) remains enabled.
   - Cart item headings on `/cart` are plain `<h3>` text and do not link back to `/product/:id`.

---

## 5. Detailed Test Cases

### TC-CART-001: Empty cart default state and "Start Shopping" navigation
- **Test Case ID:** `TC-CART-001`
- **Module Name:** Shopping Cart / Empty State & Navigation
- **Test Scenario:** Authenticated user with empty cart views empty-state prompt and navigates to products
- **Test Case Title:** Empty cart displays zero badge, empty message, and "Start Shopping" link to /products
- **Description:** Verify the default empty `/cart` UI, header cart badge count (`0 items`), absence of Order Summary/Clear Cart, and navigation via `"Start Shopping"` and footer `"🛒 Cart"` link.
- **Priority:** `P0 (Critical)`
- **Preconditions:** Authenticated user on `/` via `authenticatedPage`; `localStorage.pk_cart` is empty or unset.
- **Test Data:** `env.getCredentials('VALID_USER')`
- **Test Steps:**
  1. Verify header cart link `data-testid="nav-cart-btn"` has accessible name `"Cart, 0 items"` and no numeric badge inside.
  2. Click `data-testid="nav-cart-btn"` (or footer `"🛒 Cart"` link).
  3. Inspect `/cart` breadcrumb, heading, message, CTA, and Order Summary presence.
  4. Click `"Start Shopping"` (`data-testid="start-shopping-btn"`).
- **Expected Results:**
  - Browser navigates to `/cart` (`Cart | Peddamma’s Kitchen`) with breadcrumb `Home › Cart`.
  - Heading `"Your cart is empty"` and message `"Looks like you haven't added anything yet. Browse our delicious homemade food!"` are visible.
  - `data-testid="cart-summary"` and `data-testid="clear-cart-btn"` are not visible.
  - Clicking `"Start Shopping"` navigates to `/products` (`Order Food | Peddamma’s Kitchen`).
- **Test Type:** `Positive / Smoke / Regression`
- **Automation Feasibility:** `Automatable` (High — core Playwright baseline)

---

### TC-CART-002: Add single item with selected quantity from Home Page Best Sellers
- **Test Case ID:** `TC-CART-002`
- **Module Name:** Shopping Cart / Add to Cart (Home Entry Point)
- **Test Scenario:** Adding an item with incremented quantity from `/` updates badge, toast, storage, and `/cart`
- **Test Case Title:** Adding 2 units of 7 Cups Sweet from Home Best Sellers updates badge, toast, and /cart
- **Description:** Verify that incrementing quantity on a Best Sellers card on `/` and clicking `🛒 Add to Cart` keeps the user on `/`, shows confirmation toast, updates header badge to `2`, persists `pk_cart`, and renders the item accurately on `/cart`.
- **Priority:** `P0 (Critical)`
- **Preconditions:** Authenticated user on `/` with empty cart (`localStorage.pk_cart` empty).
- **Test Data:** `UNDER_THRESHOLD_SINGLE` (`7 Cups Sweet`, `id: "1"`, `qty: 2`, unit price `₹320`)
- **Test Steps:**
  1. Locate `"7 Cups Sweet"` card in Best Sellers on `/`.
  2. Click `Increase quantity` (`data-testid="card-qty-inc-1"`) once so card quantity shows `"2"`.
  3. Click `🛒 Add to Cart` (`data-testid="add-to-cart-1"`).
  4. Inspect URL, `role="alert"` toast, header `cart-count-badge`, and `localStorage.pk_cart`.
  5. Click `data-testid="nav-cart-btn"` to open `/cart`.
- **Expected Results:**
  - User remains on `/` (no cart drawer/modal or redirect).
  - Toast alert `"7 Cups Sweet added to cart 🛒"` is displayed.
  - Header badge shows `"2"` (`"Cart, 2 items"`).
  - `localStorage.pk_cart` contains 1 entry for product `"1"` with `quantity: 2`.
  - `/cart` shows `"Your Cart (1 item)"`, `cart-item-1` with quantity `"2"`, `"₹320 × 2"`, and item total `"₹640"`.
- **Test Type:** `Positive / Smoke / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-003: Add items from Order Food (/products) and Product Detail (/product/:id)
- **Test Case ID:** `TC-CART-003`
- **Module Name:** Shopping Cart / Add to Cart (Products & Detail Entry Points)
- **Test Scenario:** Items added from `/products` and `/product/:id` aggregate into the same cart
- **Test Case Title:** Adding products from /products and /product/:id updates header badge and /cart
- **Description:** Verify entry-point parity across `/products` (`add-to-cart-<id>`) and `/product/:id` (`detail-add-cart`), ensuring both append to `pk_cart` and update header badge count accurately.
- **Priority:** `P1 (High)`
- **Preconditions:** Authenticated user on `/products` with empty cart; wait for `"Loading products…"` to disappear.
- **Test Data:** `Mango Pickle` (`id: "2"`, `/products`, qty `1`) and `7 Cups Sweet` (`id: "1"`, `/product/1`, qty `1`)
- **Test Steps:**
  1. On `/products`, click `data-testid="add-to-cart-2"` (`Mango Pickle`).
  2. Verify toast `"Mango Pickle added to cart 🛒"` and badge `"1"`.
  3. Navigate to `/product/1` (`7 Cups Sweet`).
  4. Click `data-testid="detail-add-cart"`.
  5. Open `/cart` via `data-testid="nav-cart-btn"`.
- **Expected Results:**
  - Toast `"7 Cups Sweet added to cart 🛒"` appears and header badge becomes `"2"`.
  - `/cart` displays `"Your Cart (2 items)"` with both `cart-item-2` (`Mango Pickle`, `₹250`) and `cart-item-1` (`7 Cups Sweet`, `₹320`).
- **Test Type:** `Positive / Integration / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-004: Re-adding an existing product merges into existing line item
- **Test Case ID:** `TC-CART-004`
- **Module Name:** Shopping Cart / Line-Item Aggregation
- **Test Scenario:** Adding the same product multiple times increments quantity rather than duplicating rows
- **Test Case Title:** Adding an already-in-cart product again increments its quantity on a single row
- **Description:** Verify that adding `7 Cups Sweet` when it already exists in cart (`qty: 2`) increases its quantity (`qty: 3`) in `pk_cart` and `/cart` without creating a second line item.
- **Priority:** `P1 (High)`
- **Preconditions:** Authenticated user on `/` with `7 Cups Sweet` (`id: "1"`, `quantity: 2`) already in `pk_cart`.
- **Test Data:** `7 Cups Sweet` (`id: "1"`, existing `qty: 2`, additional `qty: 1`)
- **Test Steps:**
  1. On `/`, click `data-testid="add-to-cart-1"` with card qty `"1"`.
  2. Inspect `localStorage.pk_cart` and header badge.
  3. Navigate to `/cart`.
- **Expected Results:**
  - Header badge updates from `"2"` to `"3"`.
  - `localStorage.pk_cart` contains `1` array element for `"1"` with `quantity: 3`.
  - `/cart` displays `"Your Cart (1 item)"` and a single `cart-item-1` row with `qty-value-1 = "3"` and `item-total-1 = "₹960"`.
- **Test Type:** `Positive / Integration / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-005: Quantity increment and decrement on /cart dynamically recalculate totals
- **Test Case ID:** `TC-CART-005`
- **Module Name:** Shopping Cart / Quantity Updates & Calculations
- **Test Scenario:** Clicking `+` and `−` on `/cart` updates row total, subtotal, delivery fee, grand total, and badge
- **Test Case Title:** Incrementing and decrementing quantity on /cart recalculates subtotal, delivery, and total
- **Description:** Verify that incrementing `7 Cups Sweet` from `1` to `2` waives delivery fee (`₹49 -> FREE`) and updates totals (`₹369 -> ₹640`), and decrementing back to `1` restores `₹49` delivery fee and `₹369` total.
- **Priority:** `P0 (Critical)`
- **Preconditions:** Authenticated user on `/cart` with `7 Cups Sweet` (`id: "1"`, `qty: 1`, `price: 320`).
- **Test Data:** `UNDER_THRESHOLD_SINGLE` (`7 Cups Sweet`, `₹320`)
- **Test Steps:**
  1. Verify initial state: `qty-value-1 = "1"`, `cart-subtotal = "₹320"`, `delivery-charge = "₹49"`, `cart-grand-total = "₹369"`, badge `"1"`.
  2. Click `data-testid="qty-increase-1"`.
  3. Verify updated values and `localStorage.pk_cart`.
  4. Click `data-testid="qty-decrease-1"`.
  5. Verify restored values.
- **Expected Results:**
  - After increment: `qty-value-1 = "2"`, `item-total-1 = "₹640"`, `cart-subtotal = "₹640"`, `delivery-charge = "FREE"`, `cart-grand-total = "₹640"`, badge `"2"`, `pk_cart[0].quantity === 2`.
  - After decrement: `qty-value-1 = "1"`, `item-total-1 = "₹320"`, `cart-subtotal = "₹320"`, `delivery-charge = "₹49"`, `"Add ₹180 more for FREE delivery"` visible, `cart-grand-total = "₹369"`, badge `"1"`.
- **Test Type:** `Positive / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-006: Minimum quantity boundary disables decrement at 1
- **Test Case ID:** `TC-CART-006`
- **Module Name:** Shopping Cart / Boundary & Field Validation
- **Test Scenario:** Quantity cannot be decremented below 1 via the `−` stepper button
- **Test Case Title:** Decrease quantity button is disabled at minimum quantity 1 on /cart and product cards
- **Description:** Verify lower-bound quantity validation: when item quantity equals `1`, the `−` button (`qty-decrease-<id>`) is disabled so quantity cannot reach `0` or negative values via stepper.
- **Priority:** `P1 (High)`
- **Preconditions:** Authenticated user on `/cart` with `7 Cups Sweet` (`qty: 1`).
- **Test Data:** `UNDER_THRESHOLD_SINGLE` (`qty: 1`)
- **Test Steps:**
  1. Inspect `data-testid="qty-decrease-1"` when `qty-value-1` is `"1"`.
  2. Click `data-testid="qty-increase-1"` to reach `2` and re-inspect `qty-decrease-1`.
  3. Click `data-testid="qty-decrease-1"` back to `1`.
- **Expected Results:**
  - At `qty === 1`, `qty-decrease-1` is disabled (`disabled` attribute present) and item remains in cart.
  - At `qty === 2`, `qty-decrease-1` becomes enabled.
  - Returning to `qty === 1` disables `qty-decrease-1` again without removing the item.
- **Test Type:** `Boundary / Field Validation / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-007: High quantity upper-bound behavior and large currency formatting
- **Test Case ID:** `TC-CART-007`
- **Module Name:** Shopping Cart / Boundary & Edge Cases
- **Test Scenario:** Large quantities update totals cleanly without overflow or crash
- **Test Case Title:** Incrementing quantity past 20 / 100 units updates Indian-comma totals cleanly `[ASSUMPTION - NEEDS PRODUCT VERIFICATION]`
- **Description:** Verify behavior when incrementing an item to high quantities (e.g., `21` or `106` units). Because no maximum order-quantity cap is enforced in the current UI, verify arithmetic accuracy, Indian comma formatting (`₹4,100` / `₹19,400`), badge count, and layout stability pending product confirmation of max-limit rules.
- **Priority:** `P2 (Medium)`
- **Preconditions:** Authenticated user on `/cart` with `Karam Podi` (`id: "3"`, `price: 180`, `qty: 1`).
- **Test Data:** `Karam Podi` (`id: "3"`, `qty: 21`)
- **Test Steps:**
  1. Increment `data-testid="qty-increase-3"` 20 times to reach quantity `21`.
  2. Inspect `qty-value-3`, `item-total-3`, `cart-subtotal`, `cart-count-badge`, and `qty-increase-3` state.
- **Expected Results:**
  - `qty-value-3` equals `"21"`, `item-total-3` equals `"₹3,780"`, `cart-subtotal` equals `"₹3,780"`, `delivery-charge` equals `"FREE"`, `cart-count-badge` equals `"21"`.
  - Zero console/page errors or broken UI layout.
  - `[ASSUMPTION - NEEDS PRODUCT VERIFICATION]`: Confirm with product owner if an upper cap (e.g., max 10 or 20 per SKU) should be enforced.
- **Test Type:** `Boundary / Edge Case / Regression`
- **Automation Feasibility:** `Automatable` (Medium — fast button clicks or pre-seeded storage boundary)

---

### TC-CART-008: Free delivery threshold boundary (₹490 vs exact ₹500)
- **Test Case ID:** `TC-CART-008`
- **Module Name:** Shopping Cart / Pricing & Delivery Fee Boundary
- **Test Scenario:** Orders below ₹500 incur ₹49 delivery fee; orders at exact ₹500 qualify for FREE delivery
- **Test Case Title:** Delivery fee switches from ₹49 at ₹490 subtotal to FREE at exact ₹500 threshold
- **Description:** Verify boundary behavior around the ₹500 free-delivery threshold using `₹490` (nearest valid below-threshold catalog pair) and exact `₹500`.
- **Priority:** `P0 (Critical)`
- **Preconditions:** Authenticated user with empty cart.
- **Test Data:**
  - Below threshold: `Mango Pickle` (`₹250`) + `Chekkalu` (`₹240`) = `₹490`
  - Exact threshold: `7 Cups Sweet` (`₹320`) + `Karam Podi` (`₹180`) = `₹500`
- **Test Steps:**
  1. Add `Mango Pickle` (`id: "2"`) and `Chekkalu` (`id: "5"`) to cart and open `/cart`.
  2. Verify `cart-subtotal`, `delivery-charge`, free-delivery hint text, and `cart-grand-total`.
  3. Clear cart, then add `7 Cups Sweet` (`id: "1"`) and `Karam Podi` (`id: "3"`) and open `/cart`.
  4. Verify `cart-subtotal`, `delivery-charge`, absence of `"Add ₹... more for FREE delivery"`, and `cart-grand-total`.
- **Expected Results:**
  - At `₹490`: `cart-subtotal = "₹490"`, `delivery-charge = "₹49"`, text `"Add ₹10 more for FREE delivery"` is visible, and `cart-grand-total = "₹539"`.
  - At `₹500`: `cart-subtotal = "₹500"`, `delivery-charge = "FREE"`, free-delivery hint is hidden, and `cart-grand-total = "₹500"`.
- **Test Type:** `Boundary / Positive / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-009: Multi-item cart summary calculations, SKU vs unit counts, and no tax/promo UI
- **Test Case ID:** `TC-CART-009`
- **Module Name:** Shopping Cart / Order Summary Calculations
- **Test Scenario:** Multi-item cart aggregates line totals accurately and separates SKU count from header unit count
- **Test Case Title:** Multi-item cart verifies line math, Indian-formatted subtotal, SKU heading vs unit badge, and summary fields
- **Description:** Verify with 2 distinct items at differing quantities (`7 Cups Sweet × 3 = ₹960` + `Gongura Pickle × 1 = ₹230`) that heading counts SKUs (`2 items`), header badge counts total units (`4`), subtotal equals `₹1,190`, and Order Summary contains no unexpected tax or promo inputs `[ASSUMPTION - NEEDS PRODUCT VERIFICATION]`.
- **Priority:** `P1 (High)`
- **Preconditions:** Authenticated user on `/cart` with `7 Cups Sweet` (`qty: 3`) and `Gongura Pickle` (`qty: 1`).
- **Test Data:** `MULTI_ITEM_HIGH_QTY` (`3 × ₹320 + 1 × ₹230 = ₹1,190`)
- **Test Steps:**
  1. Inspect page `h1` heading and header `nav-cart-btn` / `cart-count-badge`.
  2. Inspect line totals `item-total-1` and `item-total-12`.
  3. Inspect `cart-summary` rows (`cart-subtotal`, `delivery-charge`, `cart-grand-total`, absence of promo/tax rows).
- **Expected Results:**
  - `h1` displays `"Your Cart (2 items)"`; header badge displays `"4"` (`"Cart, 4 items"`).
  - `item-total-1 = "₹960"` (`₹320 × 3`); `item-total-12 = "₹230"` (`₹230 × 1`).
  - `cart-subtotal = "₹1,190"`, `delivery-charge = "FREE"`, `cart-grand-total = "₹1,190"`.
  - No promo/coupon input or tax row is rendered on `/cart` `[ASSUMPTION - NEEDS PRODUCT VERIFICATION]`.
- **Test Type:** `Positive / UI / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-010: Remove individual item from multi-item cart recalculates totals & fee
- **Test Case ID:** `TC-CART-010`
- **Module Name:** Shopping Cart / Item Removal
- **Test Scenario:** Removing one item from a multi-item cart updates row list, toast, badge, and delivery charge
- **Test Case Title:** Removing 7 Cups Sweet from multi-item cart updates toast, badge, and restores ₹49 delivery fee
- **Description:** Verify that clicking the trash remove button (`remove-item-1`) when `7 Cups Sweet` (`₹960`) and `Gongura Pickle` (`₹230`) are in cart immediately removes `7 Cups Sweet`, displays `"7 Cups Sweet removed from cart"`, and recalculates remaining order below `₹500`.
- **Priority:** `P0 (Critical)`
- **Preconditions:** Authenticated user on `/cart` with `7 Cups Sweet` (`qty: 3`) and `Gongura Pickle` (`qty: 1`).
- **Test Data:** `MULTI_ITEM_HIGH_QTY`
- **Test Steps:**
  1. Click `data-testid="remove-item-1"`.
  2. Inspect toast alert, remaining items, header badge, `Order Summary`, and `localStorage.pk_cart`.
- **Expected Results:**
  - `cart-item-1` is removed immediately without confirmation dialog; `cart-item-12` remains.
  - Toast alert `"7 Cups Sweet removed from cart"` appears.
  - Heading updates to `"Your Cart (1 item)"`; header badge updates from `"4"` to `"1"`.
  - `cart-subtotal = "₹230"`, `delivery-charge = "₹49"`, `"Add ₹270 more for FREE delivery"` appears, and `cart-grand-total = "₹279"`.
- **Test Type:** `Positive / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-011: Removing the last remaining item transitions to empty cart state
- **Test Case ID:** `TC-CART-011`
- **Module Name:** Shopping Cart / Item Removal
- **Test Scenario:** Removing the sole item in `/cart` renders the empty cart screen
- **Test Case Title:** Removing the only item in cart displays empty cart UI and resets badge to 0
- **Description:** Verify removing the last remaining line item transitions `/cart` smoothly to `"Your cart is empty"` and resets `localStorage.pk_cart`.
- **Priority:** `P1 (High)`
- **Preconditions:** Authenticated user on `/cart` with `Gongura Pickle` (`id: "12"`, `qty: 1`) as the sole item.
- **Test Data:** Single cart item (`id: "12"`)
- **Test Steps:**
  1. Click `data-testid="remove-item-12"`.
  2. Inspect `/cart` main content, toast alert, header cart link, and `localStorage.pk_cart`.
- **Expected Results:**
  - Toast `"Gongura Pickle removed from cart"` appears.
  - `"Your cart is empty"` heading and `"Start Shopping"` link are rendered; `cart-summary` is hidden.
  - Header cart link reads `"Cart, 0 items"` with no badge number; `localStorage.pk_cart` equals `"[]"`.
- **Test Type:** `Positive / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-012: Clear Cart button empties multi-item cart immediately
- **Test Case ID:** `TC-CART-012`
- **Module Name:** Shopping Cart / Clear Cart
- **Test Scenario:** Clicking `Clear Cart` empties all items in one action
- **Test Case Title:** Clear Cart removes all items, displays "Cart cleared" toast, and shows empty state
- **Description:** Verify `Clear Cart` (`data-testid="clear-cart-btn"`) clears a populated multi-item cart immediately without a blocking modal, updates `pk_cart`, resets header badge, and shows empty state.
- **Priority:** `P1 (High)`
- **Preconditions:** Authenticated user on `/cart` with `>= 2` items in cart.
- **Test Data:** `EXACT_BOUNDARY_PAIR` (`7 Cups Sweet` + `Karam Podi`)
- **Test Steps:**
  1. Click `data-testid="clear-cart-btn"`.
  2. Inspect toast alert, `/cart` UI, header cart link, and `localStorage.pk_cart`.
- **Expected Results:**
  - Toast alert `"Cart cleared"` is visible.
  - `"Your cart is empty"` and `"Start Shopping"` are visible; `cart-items-list` and `cart-summary` are absent.
  - Header cart link reads `"Cart, 0 items"`; `localStorage.pk_cart` equals `"[]"`.
- **Test Type:** `Positive / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-013: Cart state persists across page reload and cross-route navigation
- **Test Case ID:** `TC-CART-013`
- **Module Name:** Shopping Cart / Persistence Integration
- **Test Scenario:** Cart contents, quantities, and badge survive full page reloads and navigation
- **Test Case Title:** Populated cart persists across page.reload() and navigation across /, /products, and /cart
- **Description:** Verify that `localStorage.pk_cart` preserves item IDs, quantities, and calculated summary across full page reload (`page.reload()`) and navigation between routes.
- **Priority:** `P0 (Critical)`
- **Preconditions:** Authenticated user on `/cart` with `7 Cups Sweet` (`qty: 2`) and `Karam Podi` (`qty: 1`).
- **Test Data:** `EXACT_BOUNDARY_PAIR` with `7 Cups Sweet` incremented to `qty: 2` (`Subtotal ₹820`)
- **Test Steps:**
  1. Navigate to `/` and verify header badge shows `"3"`.
  2. Navigate back to `/cart`.
  3. Trigger a full browser reload (`page.reload()`).
  4. Verify cart items, quantities, subtotal, and header badge after reload.
- **Expected Results:**
  - Across navigation and after reload, user remains on `/cart` (`Cart | Peddamma’s Kitchen`).
  - Header badge remains `"3"`, `cart-item-1` shows qty `"2"`, `cart-item-3` shows qty `"1"`, and `cart-subtotal = "₹820"`.
- **Test Type:** `Integration / Persistence / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-014: End-to-End shopping flow from Products through Cart to Checkout
- **Test Case ID:** `TC-CART-014`
- **Module Name:** Shopping Cart / End-to-End Workflow
- **Test Scenario:** User adds item on `/products`, continues shopping, adjusts cart quantity, and proceeds to `/checkout`
- **Test Case Title:** End-to-End /products -> Add -> /cart -> Continue Shopping -> Proceed to Checkout carries summary to /checkout
- **Description:** Verify complete pre-payment cart workflow across `/products`, `/cart`, `← Continue Shopping`, and `Proceed to Checkout →`, confirming accurate handoff to `/checkout`.
- **Priority:** `P0 (Critical)`
- **Preconditions:** Authenticated user on `/products` with empty cart.
- **Test Data:** `7 Cups Sweet` (`id: "1"`, `₹320`) + `Karam Podi` (`id: "3"`, `₹180`)
- **Test Steps:**
  1. On `/products`, add `7 Cups Sweet` (`id: "1"`) to cart and open `/cart`.
  2. Verify `Delivery Charges` is `₹49` and `Total Amount` is `₹369`.
  3. Click `← Continue Shopping` (`data-testid="continue-shopping-btn"`) to return to `/products`.
  4. Add `Karam Podi` (`id: "3"`) and open `/cart`.
  5. Verify `Subtotal = "₹500"`, `Delivery Charges = "FREE"`, `Total Amount = "₹500"`.
  6. Click `Proceed to Checkout →` (`data-testid="proceed-to-checkout-btn"`).
- **Expected Results:**
  - `Continue Shopping` navigates cleanly to `/products`.
  - `Proceed to Checkout →` navigates to `/checkout` (`Checkout | Peddamma’s Kitchen`) with breadcrumb `Home › Cart › Checkout`.
  - Checkout `Cart Summary` displays `"7 Cups Sweet × 1"`, `"Karam Podi × 1"`, and `"Total ₹500"`.
- **Test Type:** `End-to-End / Smoke / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-015: "Buy Now" bypasses existing Cart and routes directly to Checkout
- **Test Case ID:** `TC-CART-015`
- **Module Name:** Shopping Cart / Buy Now Integration
- **Test Scenario:** `Buy Now` opens single-item Checkout without mutating existing cart items
- **Test Case Title:** Clicking Buy Now navigates to /checkout?buyNow=<id>&qty=<qty> without altering pk_cart
- **Description:** Verify that when items already exist in `pk_cart`, clicking `Buy Now` on another product (`Boorelu`, `id: "14"`) routes to `/checkout?buyNow=14&qty=1` with `Boorelu` (`Total: ₹349` incl. `₹49` delivery) while leaving `pk_cart` and the header badge unchanged.
- **Priority:** `P1 (High)`
- **Preconditions:** Authenticated user on `/` with `7 Cups Sweet` (`qty: 1`) already in `pk_cart`.
- **Test Data:** Cart item `7 Cups Sweet` (`id: "1"`); Buy Now item `BUY_NOW_ITEM` (`Boorelu`, `id: "14"`, `₹300`, `qty: 1`)
- **Test Steps:**
  1. Confirm header badge shows `"1"`.
  2. Click `Buy Now` (`data-testid="buy-now-14"`) on `Boorelu` card.
  3. Inspect URL, Checkout `Cart Summary`, header cart badge, and `localStorage.pk_cart`.
  4. Click header `nav-cart-btn` to return to `/cart`.
- **Expected Results:**
  - Browser navigates to `/checkout?buyNow=14&qty=1`.
  - Checkout `Cart Summary` displays `"Boorelu × 1"` (`₹300`) and `"Total ₹349"`.
  - Header badge stays `"1"` and `localStorage.pk_cart` still holds only `7 Cups Sweet` (`qty: 1`).
  - Navigating to `/cart` displays only `7 Cups Sweet`.
- **Test Type:** `Integration / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-016: Out-of-Stock product blocks Add to Cart and Buy Now
- **Test Case ID:** `TC-CART-016`
- **Module Name:** Shopping Cart / Out-of-Stock Validation
- **Test Scenario:** Out-of-stock products cannot be added to cart from `/products` or `/product/:id`
- **Test Case Title:** Out-of-Stock Gutti Vankaya Pickle disables Add to Cart and Buy Now on /products and /product/7
- **Description:** Verify that `Gutti Vankaya Pickle` (`id: "7"`, `Out of Stock`) disables `Add to Cart` and `Buy Now` on `/products` and `/product/7`, displays availability/stock alert, and never increments the cart badge.
- **Priority:** `P1 (High)`
- **Preconditions:** Authenticated user with empty cart.
- **Test Data:** `OUT_OF_STOCK_ITEM` (`Gutti Vankaya Pickle`, `id: "7"`)
- **Test Steps:**
  1. Navigate to `/products` and locate `"Gutti Vankaya Pickle"` card.
  2. Verify `"Out of Stock"` label, `"Est. delivery: Currently unavailable"`, and disabled state of `add-to-cart-7` and `buy-now-7`.
  3. Navigate to `/product/7`.
  4. Verify `"This product is currently out of stock. Check back soon!"` alert and disabled state of `detail-add-cart` and `Buy Now`.
  5. Verify header cart link still reads `"Cart, 0 items"`.
- **Expected Results:**
  - `Add to Cart` and `Buy Now` buttons are `disabled` on both `/products` and `/product/7`.
  - Cart badge remains `"0 items"` and `localStorage.pk_cart` remains empty.
- **Test Type:** `Negative / Boundary / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-017: Unauthenticated direct access to /cart and footer Cart link redirects to /login
- **Test Case ID:** `TC-CART-017`
- **Module Name:** Shopping Cart / Access Control & Security
- **Test Scenario:** Unauthenticated users cannot access `/cart`
- **Test Case Title:** Direct /cart navigation and footer Cart link while unauthenticated redirect to /login
- **Description:** Verify route protection for `/cart` when no active session exists (`localStorage.pk_logged_in` absent), both via direct URL navigation and clicking footer `"🛒 Cart"` on `/login`.
- **Priority:** `P0 (Critical)`
- **Preconditions:** Browser is unauthenticated (`tests/seed.spec.js`, `localStorage` cleared).
- **Test Data:** None
- **Test Steps:**
  1. Navigate directly to `https://peddammaskitchen.netlify.app/cart`.
  2. Verify redirect to `/login` and visibility of `"Log In"` form.
  3. Click footer Quick Links `"🛒 Cart"` link on `/login`.
- **Expected Results:**
  - Direct navigation to `/cart` redirects to `/login` (`Login | Peddamma’s Kitchen`).
  - Clicking footer `"🛒 Cart"` keeps/returns unauthenticated user to `/login`; cart contents are not exposed.
- **Test Type:** `Negative / Security / Integration / Regression`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-018: Malformed localStorage.pk_cart JSON recovers gracefully without crash
- **Test Case ID:** `TC-CART-018`
- **Module Name:** Shopping Cart / Storage Resilience & Error Handling
- **Test Scenario:** Corrupted JSON in `localStorage.pk_cart` falls back cleanly to empty cart
- **Test Case Title:** Malformed JSON in localStorage.pk_cart renders empty cart UI with zero uncaught page errors
- **Description:** Verify client-side JSON parsing resilience when `localStorage.pk_cart` contains invalid JSON (`"{invalid_json"`), confirming the page renders `"Your cart is empty"` without blanking or throwing unhandled exceptions.
- **Priority:** `P2 (Medium)`
- **Preconditions:** Authenticated user session via `authenticatedPage`.
- **Test Data:** `CORRUPT_CART_JSON = "{invalid_json"`
- **Test Steps:**
  1. Attach `pageerror` listener.
  2. Set `localStorage.setItem('pk_cart', '{invalid_json')` via `page.evaluate()`.
  3. Navigate to `/cart`.
- **Expected Results:**
  - `/cart` loads cleanly with `"Your cart is empty"` and header `"Cart, 0 items"`.
  - Zero uncaught `pageerror` exceptions occur.
- **Test Type:** `Negative / Resilience / Edge Case`
- **Automation Feasibility:** `Automatable` (High)

---

### TC-CART-019: Weight variant selection propagation to price and cart line item
- **Test Case ID:** `TC-CART-019`
- **Module Name:** Shopping Cart / Product Variant Integration
- **Test Scenario:** Selecting non-default weight (`500g` / `1kg`) before adding to cart should carry variant details and price
- **Test Case Title:** Weight variant selection (500g / 1kg) behavior on Add to Cart and /cart `[OBSERVED GAP - NEEDS PRODUCT VERIFICATION]`
- **Description:** Live exploration showed selecting `500g` or `1kg` on `7 Cups Sweet` does not change price (`₹320`), does not persist a weight property into `pk_cart`, displays no weight on `/cart`, and merges `250g` + `500g` into one row. Documented as a verification case pending product decision on whether weights should affect pricing and create distinct cart rows.
- **Priority:** `P2 (Medium)`
- **Preconditions:** Authenticated user on `/products` with empty cart.
- **Test Data:** `7 Cups Sweet` (`id: "1"`), weight `"500g"`, then weight `"1kg"`
- **Test Steps:**
  1. On `/products`, click weight button `"500g"` (`data-testid="weight-500g-1"`) on `7 Cups Sweet`.
  2. Click `add-to-cart-1` and inspect `localStorage.pk_cart`.
  3. Select `"1kg"` (`data-testid="weight-1kg-1"`), click `add-to-cart-1`, and open `/cart`.
- **Expected Results:**
  - `[OBSERVED BEHAVIOR]`: Button `aria-pressed` updates on card, `pk_cart` stores `{ product, quantity: 2 }` with no weight field, and `/cart` renders one row at `₹320 × 2`.
  - `[ASSUMPTION - NEEDS PRODUCT VERIFICATION]`: Confirm expected business rule—whether weight variants should carry distinct unit prices and distinct cart line items.
- **Test Type:** `Integration / Edge Case / Defect Verification`
- **Automation Feasibility:** `Partially Automatable` (Wait for product confirmation before enforcing expected weight-price assertion)

---

### TC-CART-020: Cart state behavior across Logout and multi-user login
- **Test Case ID:** `TC-CART-020`
- **Module Name:** Shopping Cart / Session & Multi-User Isolation
- **Test Scenario:** Verify whether cart state is cleared or isolated when logging out and signing in as another user
- **Test Case Title:** Cart persistence across Logout and subsequent login with another accepted username `[ASSUMPTION - NEEDS PRODUCT VERIFICATION]`
- **Description:** Live exploration showed logging out removes `pk_logged_in` and `pk_username` while leaving `pk_cart` in `localStorage`, causing a subsequent user (`demo`) on the same browser to inherit the prior user's cart items.
- **Priority:** `P2 (Medium)`
- **Preconditions:** Authenticated primary user (`VALID_USER`) with 2 items in cart.
- **Test Data:** `env.getCredentials('VALID_USER')` and alternate username from `loginData.ACCEPTED_USERNAMES` (`"demo"`)
- **Test Steps:**
  1. Add `7 Cups Sweet` (`id: "1"`) and `Karam Podi` (`id: "3"`) as `VALID_USER`.
  2. Open `Profile menu` and click `Logout`.
  3. Sign in with alternate username (`"demo"`) and valid password.
  4. Inspect header cart badge and open `/cart`.
- **Expected Results:**
  - `[OBSERVED BEHAVIOR]`: `localStorage.pk_cart` remains populated after logout and appears under `"demo"` (`Cart, 2 items`).
  - `[ASSUMPTION - NEEDS PRODUCT VERIFICATION]`: Confirm whether logout should clear `pk_cart` or namespace cart storage per `pk_username` for shared-device privacy.
- **Test Type:** `Security / Session / Integration`
- **Automation Feasibility:** `Partially Automatable` (Verify requirement first before asserting clear vs preserve)

---

### TC-CART-021: Zero console errors, page errors, and failed network requests during Cart flows
- **Test Case ID:** `TC-CART-021`
- **Module Name:** Shopping Cart / Telemetry & Non-Functional Verification
- **Test Scenario:** Full cart interaction lifecycle runs cleanly without JS runtime errors or failed network calls
- **Test Case Title:** Cart add, update, remove, clear, and checkout redirect emit zero console/page errors and zero failed requests
- **Description:** Verify browser stability and telemetry during a full Cart interaction flow (empty `/cart` -> `/products` -> add -> `/cart` qty +/- -> remove -> clear), confirming zero `console.error`, zero `pageerror`, and zero HTTP `>= 400` responses.
- **Priority:** `P2 (Medium)`
- **Preconditions:** Authenticated user via `authenticatedPage` with listeners attached for `console`, `pageerror`, and `response`.
- **Test Data:** `EXACT_BOUNDARY_PAIR` (`7 Cups Sweet` + `Karam Podi`)
- **Test Steps:**
  1. Attach Playwright `console`, `pageerror`, and `response` listeners.
  2. Navigate to `/cart` (empty), then `/products`, add `7 Cups Sweet` and `Karam Podi`.
  3. Open `/cart`, increment `7 Cups Sweet`, decrement `7 Cups Sweet`, remove `Karam Podi`, and click `Clear Cart`.
  4. Inspect captured errors and responses.
- **Expected Results:**
  - Zero `console.error` entries and zero uncaught `pageerror` exceptions.
  - Zero failed network responses (`status >= 400`).
- **Test Type:** `Non-Functional / Telemetry / Regression`
- **Automation Feasibility:** `Automatable` (High)
