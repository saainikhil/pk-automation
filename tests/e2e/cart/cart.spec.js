// spec: specs/cart.plan.md
// auth-seed: tests/seeds/authenticated.seed.spec.js
// unauth-seed: tests/seed.spec.js
//
// Excluded Pending Product Verification (not automated per scope):
// - TC-CART-007: Maximum per-item quantity cap expectation unconfirmed
// - TC-CART-009 (partial): Promo/coupon and tax UI absence unconfirmed (verified math/count checks automated)
// - TC-CART-019: Weight variant pricing and separate line-item behavior unconfirmed
// - TC-CART-020: Cart persistence vs isolation across logout/user switching unconfirmed

import * as allure from 'allure-js-commons';
import { test, expect } from '../../fixtures/testFixtures.js';

async function attachAllureMetadata({ tmsId, story, severity = 'normal' }) {
  await allure.epic('Peddamma Kitchen');
  await allure.feature('Shopping Cart');
  await allure.story(story);
  await allure.tms(tmsId);
  await allure.severity(severity);
}

test.describe('Shopping Cart Suite', () => {
  test('TC-CART-001: Empty cart displays zero badge, empty message, and Start Shopping link @smoke', async ({
    authenticatedPage,
    headerNav,
    cartPage,
    productsPage,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-001',
      story: 'Empty Cart State & Navigation',
      severity: 'blocker',
    });

    // 1. Verify empty header Cart link state on Home
    await expect(headerNav.cartLink).toHaveAccessibleName('Cart, 0 items');
    await expect(headerNav.cartCountBadge).toBeHidden();

    // 2. Navigate to /cart via header Cart link
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
    await expect(authenticatedPage).toHaveTitle(messages.CART_PAGE_TITLE);
    await expect(cartPage.breadcrumb).toContainText('Home');
    await expect(cartPage.breadcrumb).toContainText('Cart');

    // 3. Verify empty state messaging and absence of Order Summary / Clear Cart
    await expect(cartPage.emptyCartHeading).toHaveText(messages.EMPTY_CART_HEADING);
    await expect(cartPage.getEmptyCartMessage(messages.EMPTY_CART_DESCRIPTION)).toBeVisible();
    await expect(cartPage.startShoppingLink).toBeVisible();
    await expect(cartPage.orderSummary).toBeHidden();
    await expect(cartPage.clearCartButton).toBeHidden();

    // 4. Click Start Shopping and verify navigation to /products
    await cartPage.clickStartShopping();
    await expect(authenticatedPage).toHaveURL(urls.PRODUCT_PAGE, { timeout: env.timeouts.navigation });
    await expect(authenticatedPage).toHaveTitle(messages.PRODUCTS_PAGE_TITLE);
    await productsPage.waitUntilLoaded();
    await expect(productsPage.heading).toBeVisible();
  });

  test('TC-CART-002: Adding 2 units of 7 Cups Sweet from Home Best Sellers updates badge, toast, and /cart @smoke', async ({
    authenticatedPage,
    homePage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-002',
      story: 'Add to Cart from Home Best Sellers',
      severity: 'blocker',
    });

    const { productId, name, unitPrice, qty, twoQtyLineTotal } = cartData.UNDER_THRESHOLD_SINGLE;

    // 1. Increment 7 Cups Sweet card quantity on Home Best Sellers from 1 to 2
    await homePage.incrementCardQuantity(productId, 1);
    await expect(homePage.getCardQuantityValue(productId)).toHaveText(String(qty));

    // 2. Click Add to Cart and verify user remains on Home with toast, badge, and storage updated
    await homePage.addProductToCart(productId);
    await expect(authenticatedPage).toHaveURL(urls.HOME_PAGE);
    await expect(headerNav.getToastAlert(messages.addedToCartToast(name))).toBeVisible();
    await expect(headerNav.cartCountBadge).toHaveText(String(qty));
    await expect(headerNav.cartLink).toHaveAccessibleName(`Cart, ${qty} items`);

    const storage = await cartPage.getCartStorage();
    expect(storage.items).toHaveLength(1);
    expect(storage.items[0].product.id).toBe(productId);
    expect(storage.items[0].quantity).toBe(qty);

    // 3. Open /cart and verify single line item details and total
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
    await expect(cartPage.heading).toHaveText(messages.cartHeadingText(1));
    await expect(cartPage.getCartItem(productId)).toBeVisible();
    await expect(cartPage.getQuantityValue(productId)).toHaveText(String(qty));
    await expect(cartPage.getItemUnitMath(productId, unitPrice, qty)).toBeVisible();
    await expect(cartPage.getItemTotal(productId)).toHaveText(twoQtyLineTotal);
  });

  test('TC-CART-003: Adding products from /products and /product/:id updates header badge and /cart', async ({
    authenticatedPage,
    productsPage,
    productDetailPage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-003',
      story: 'Add to Cart Across Products & Product Detail',
      severity: 'critical',
    });

    const { MANGO_PICKLE, SEVEN_CUPS_SWEET } = cartData.PRODUCTS;

    // 1. Open /products and add Mango Pickle (id: 2)
    await productsPage.navigate();
    await expect(authenticatedPage).toHaveURL(urls.PRODUCT_PAGE, { timeout: env.timeouts.navigation });
    await productsPage.addProductToCart(MANGO_PICKLE.id);
    await expect(headerNav.getToastAlert(messages.addedToCartToast(MANGO_PICKLE.name))).toBeVisible();
    await expect(headerNav.cartCountBadge).toHaveText('1');

    // 2. Open /product/1 (7 Cups Sweet) and add from Product Detail
    await productsPage.openProductDetails(SEVEN_CUPS_SWEET.id);
    await expect(authenticatedPage).toHaveURL(urls.productDetail(SEVEN_CUPS_SWEET.id), {
      timeout: env.timeouts.navigation,
    });
    await expect(productDetailPage.productName).toHaveText(SEVEN_CUPS_SWEET.name);
    await productDetailPage.addToCart();

    await expect(headerNav.getToastAlert(messages.addedToCartToast(SEVEN_CUPS_SWEET.name))).toBeVisible();
    await expect(headerNav.cartCountBadge).toHaveText('2');

    // 3. Open /cart and verify both products appear as distinct line items
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
    await expect(cartPage.heading).toHaveText(messages.cartHeadingText(2));
    await expect(cartPage.getCartItem(MANGO_PICKLE.id)).toBeVisible();
    await expect(cartPage.getItemTotal(MANGO_PICKLE.id)).toHaveText(`₹${MANGO_PICKLE.price}`);
    await expect(cartPage.getCartItem(SEVEN_CUPS_SWEET.id)).toBeVisible();
    await expect(cartPage.getItemTotal(SEVEN_CUPS_SWEET.id)).toHaveText(`₹${SEVEN_CUPS_SWEET.price}`);
  });

  test('TC-CART-004: Adding an already-in-cart product again increments its quantity on a single row', async ({
    authenticatedPage,
    productsPage,
    homePage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-004',
      story: 'Duplicate Add Line-Item Merging',
      severity: 'critical',
    });

    const { SEVEN_CUPS_SWEET } = cartData.PRODUCTS;

    // 1. Seed 2 units of 7 Cups Sweet via /products
    await productsPage.navigate();
    await productsPage.incrementCardQuantity(SEVEN_CUPS_SWEET.id, 1);
    await productsPage.addProductToCart(SEVEN_CUPS_SWEET.id);
    await expect(headerNav.cartCountBadge).toHaveText('2');

    // 2. Navigate to Home (fresh card qty 1) and add 7 Cups Sweet again
    await headerNav.goHome();
    await expect(authenticatedPage).toHaveURL(urls.HOME_PAGE, { timeout: env.timeouts.navigation });
    await homePage.addProductToCart(SEVEN_CUPS_SWEET.id);

    // 3. Verify merged storage and badge count
    await expect(headerNav.cartCountBadge).toHaveText('3');
    const storage = await cartPage.getCartStorage();
    expect(storage.items).toHaveLength(1);
    expect(storage.items[0].product.id).toBe(SEVEN_CUPS_SWEET.id);
    expect(storage.items[0].quantity).toBe(3);

    // 4. Open /cart and verify single merged row with updated total
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
    await expect(cartPage.heading).toHaveText(messages.cartHeadingText(1));
    await expect(cartPage.getQuantityValue(SEVEN_CUPS_SWEET.id)).toHaveText('3');
    await expect(cartPage.getItemTotal(SEVEN_CUPS_SWEET.id)).toHaveText('₹960');
  });

  test('TC-CART-005: Incrementing and decrementing quantity on /cart recalculates subtotal, delivery, and total @smoke', async ({
    authenticatedPage,
    homePage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-005',
      story: 'Quantity Stepper & Dynamic Recalculation',
      severity: 'blocker',
    });

    const {
      productId,
      singleQtySubtotal,
      singleQtyDelivery,
      singleQtyTotal,
      remainingForFree,
      twoQtyLineTotal,
    } = cartData.UNDER_THRESHOLD_SINGLE;

    // 1. Add 1 unit of 7 Cups Sweet and open /cart
    await homePage.addProductToCart(productId);
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });

    // 2. Verify initial below-threshold totals
    await expect(cartPage.getQuantityValue(productId)).toHaveText('1');
    await expect(cartPage.subtotal).toHaveText(singleQtySubtotal);
    await expect(cartPage.deliveryCharge).toHaveText(singleQtyDelivery);
    await expect(cartPage.freeDeliveryPrompt).toHaveText(messages.freeDeliveryHint(remainingForFree));
    await expect(cartPage.grandTotal).toHaveText(singleQtyTotal);
    await expect(headerNav.cartCountBadge).toHaveText('1');

    // 3. Increment quantity to 2 and verify free delivery + updated totals + storage
    await cartPage.incrementItemQuantity(productId, 1);
    await expect(cartPage.getQuantityValue(productId)).toHaveText('2');
    await expect(cartPage.getItemTotal(productId)).toHaveText(twoQtyLineTotal);
    await expect(cartPage.subtotal).toHaveText(twoQtyLineTotal);
    await expect(cartPage.deliveryCharge).toHaveText(messages.FREE_DELIVERY_LABEL);
    await expect(cartPage.freeDeliveryPrompt).toBeHidden();
    await expect(cartPage.grandTotal).toHaveText(twoQtyLineTotal);
    await expect(headerNav.cartCountBadge).toHaveText('2');

    const storage = await cartPage.getCartStorage();
    expect(storage.items[0].quantity).toBe(2);

    // 4. Decrement back to 1 and verify delivery charge and prompt are restored
    await cartPage.decrementItemQuantity(productId, 1);
    await expect(cartPage.getQuantityValue(productId)).toHaveText('1');
    await expect(cartPage.getItemTotal(productId)).toHaveText(singleQtySubtotal);
    await expect(cartPage.subtotal).toHaveText(singleQtySubtotal);
    await expect(cartPage.deliveryCharge).toHaveText(singleQtyDelivery);
    await expect(cartPage.freeDeliveryPrompt).toHaveText(messages.freeDeliveryHint(remainingForFree));
    await expect(cartPage.grandTotal).toHaveText(singleQtyTotal);
    await expect(headerNav.cartCountBadge).toHaveText('1');
  });

  test('TC-CART-006: Decrease quantity button is disabled at minimum quantity 1 on /cart and product cards', async ({
    authenticatedPage,
    homePage,
    headerNav,
    cartPage,
    cartData,
    urls,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-006',
      story: 'Minimum Quantity Boundary Validation',
      severity: 'critical',
    });

    const { id } = cartData.PRODUCTS.SEVEN_CUPS_SWEET;

    // 1. Verify decrement button is disabled at qty 1 on Home product card
    await expect(homePage.getCardQuantityValue(id)).toHaveText('1');
    await expect(homePage.getCardDecreaseQtyButton(id)).toBeDisabled();

    // 2. Add item and open /cart
    await homePage.addProductToCart(id);
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });

    // 3. Verify decrement button is disabled at qty 1, enables at qty 2, and disables again at qty 1
    await expect(cartPage.getQuantityValue(id)).toHaveText('1');
    await expect(cartPage.getDecreaseQtyButton(id)).toBeDisabled();

    await cartPage.incrementItemQuantity(id, 1);
    await expect(cartPage.getQuantityValue(id)).toHaveText('2');
    await expect(cartPage.getDecreaseQtyButton(id)).toBeEnabled();

    await cartPage.decrementItemQuantity(id, 1);
    await expect(cartPage.getQuantityValue(id)).toHaveText('1');
    await expect(cartPage.getDecreaseQtyButton(id)).toBeDisabled();
    await expect(cartPage.getCartItem(id)).toBeVisible();
  });

  test('TC-CART-008: Delivery fee switches from ₹49 at ₹490 subtotal to FREE at exact ₹500 threshold', async ({
    authenticatedPage,
    productsPage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-008',
      story: 'Free Delivery Threshold Boundary',
      severity: 'blocker',
    });

    const belowPair = cartData.NEAR_BOUNDARY_PAIR;
    const exactPair = cartData.EXACT_BOUNDARY_PAIR;

    // 1. Add ₹490 pair (Mango Pickle + Chekkalu) on /products and verify ₹49 delivery fee
    await productsPage.navigate();
    for (const id of belowPair.itemIds) {
      await productsPage.addProductToCart(id);
    }
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });

    await expect(cartPage.subtotal).toHaveText(belowPair.subtotal);
    await expect(cartPage.deliveryCharge).toHaveText(belowPair.delivery);
    await expect(cartPage.freeDeliveryPrompt).toHaveText(
      messages.freeDeliveryHint(belowPair.remainingForFree),
    );
    await expect(cartPage.grandTotal).toHaveText(belowPair.total);

    // 2. Clear cart, return to /products, and add exact ₹500 pair (7 Cups Sweet + Karam Podi)
    await cartPage.clearCart();
    await cartPage.clickStartShopping();
    await expect(authenticatedPage).toHaveURL(urls.PRODUCT_PAGE, { timeout: env.timeouts.navigation });
    await productsPage.waitUntilLoaded();

    for (const id of exactPair.itemIds) {
      await productsPage.addProductToCart(id);
    }
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });

    await expect(cartPage.subtotal).toHaveText(exactPair.subtotal);
    await expect(cartPage.deliveryCharge).toHaveText(exactPair.delivery);
    await expect(cartPage.freeDeliveryPrompt).toBeHidden();
    await expect(cartPage.grandTotal).toHaveText(exactPair.total);
  });

  test('TC-CART-009: Multi-item cart verifies line math, Indian-formatted subtotal, SKU heading, and unit badge', async ({
    authenticatedPage,
    homePage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-009',
      story: 'Multi-Item Order Summary Calculations',
      severity: 'critical',
    });

    const { primary, secondary, skuCount, totalUnits, subtotal, delivery, total } =
      cartData.MULTI_ITEM_HIGH_QTY;

    // 1. Add 3 units of 7 Cups Sweet and 1 unit of Gongura Pickle from Home Best Sellers
    await homePage.incrementCardQuantity(primary.id, primary.qty - 1);
    await homePage.addProductToCart(primary.id);
    await homePage.addProductToCart(secondary.id);

    // 2. Open /cart and verify SKU count vs total unit count, line math, and Indian-comma totals
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });

    await expect(cartPage.heading).toHaveText(messages.cartHeadingText(skuCount));
    await expect(headerNav.cartCountBadge).toHaveText(String(totalUnits));
    await expect(headerNav.cartLink).toHaveAccessibleName(`Cart, ${totalUnits} items`);

    await expect(cartPage.getItemUnitMath(primary.id, primary.unitPrice, primary.qty)).toBeVisible();
    await expect(cartPage.getItemTotal(primary.id)).toHaveText(primary.lineTotal);
    await expect(cartPage.getItemUnitMath(secondary.id, secondary.unitPrice, secondary.qty)).toBeVisible();
    await expect(cartPage.getItemTotal(secondary.id)).toHaveText(secondary.lineTotal);

    await expect(cartPage.subtotal).toHaveText(subtotal);
    await expect(cartPage.deliveryCharge).toHaveText(delivery);
    await expect(cartPage.grandTotal).toHaveText(total);
  });

  test('TC-CART-010: Removing 7 Cups Sweet from multi-item cart updates toast, badge, and restores ₹49 delivery fee', async ({
    authenticatedPage,
    homePage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-010',
      story: 'Individual Item Removal & Fee Recalculation',
      severity: 'blocker',
    });

    const { primary, secondary, afterPrimaryRemoval } = cartData.MULTI_ITEM_HIGH_QTY;

    // 1. Populate multi-item cart from Home and open /cart
    await homePage.incrementCardQuantity(primary.id, primary.qty - 1);
    await homePage.addProductToCart(primary.id);
    await homePage.addProductToCart(secondary.id);
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });

    // 2. Remove 7 Cups Sweet and verify toast, remaining item, badge, and ₹49 fee restoration
    await cartPage.removeItem(primary.id);

    await expect(cartPage.getCartItem(primary.id)).toBeHidden();
    await expect(cartPage.getCartItem(secondary.id)).toBeVisible();
    await expect(headerNav.getToastAlert(messages.removedFromCartToast(primary.name))).toBeVisible();

    await expect(cartPage.heading).toHaveText(messages.cartHeadingText(afterPrimaryRemoval.skuCount));
    await expect(headerNav.cartCountBadge).toHaveText(String(afterPrimaryRemoval.totalUnits));
    await expect(cartPage.subtotal).toHaveText(afterPrimaryRemoval.subtotal);
    await expect(cartPage.deliveryCharge).toHaveText(afterPrimaryRemoval.delivery);
    await expect(cartPage.freeDeliveryPrompt).toHaveText(
      messages.freeDeliveryHint(afterPrimaryRemoval.remainingForFree),
    );
    await expect(cartPage.grandTotal).toHaveText(afterPrimaryRemoval.total);
  });

  test('TC-CART-011: Removing the only item in cart displays empty cart UI and resets badge to 0', async ({
    authenticatedPage,
    homePage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-011',
      story: 'Last Item Removal to Empty State',
      severity: 'critical',
    });

    const { GONGURA_PICKLE } = cartData.PRODUCTS;

    // 1. Add single item (Gongura Pickle) and open /cart
    await homePage.addProductToCart(GONGURA_PICKLE.id);
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });

    // 2. Remove last item and verify transition to empty state and empty storage
    await cartPage.removeItem(GONGURA_PICKLE.id);

    await expect(headerNav.getToastAlert(messages.removedFromCartToast(GONGURA_PICKLE.name))).toBeVisible();
    await expect(cartPage.emptyCartHeading).toHaveText(messages.EMPTY_CART_HEADING);
    await expect(cartPage.startShoppingLink).toBeVisible();
    await expect(cartPage.orderSummary).toBeHidden();
    await expect(headerNav.cartLink).toHaveAccessibleName('Cart, 0 items');
    await expect(headerNav.cartCountBadge).toBeHidden();

    const storage = await cartPage.getCartStorage();
    expect(storage.raw).toBe('[]');
    expect(storage.items).toEqual([]);
  });

  test('TC-CART-012: Clear Cart removes all items, displays Cart cleared toast, and shows empty state', async ({
    authenticatedPage,
    productsPage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-012',
      story: 'Clear Cart Lifecycle',
      severity: 'critical',
    });

    // 1. Add 2 items on /products and open /cart
    await productsPage.navigate();
    for (const id of cartData.EXACT_BOUNDARY_PAIR.itemIds) {
      await productsPage.addProductToCart(id);
    }
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });

    // 2. Click Clear Cart and verify toast, empty UI, zero badge, and empty localStorage
    await cartPage.clearCart();

    await expect(headerNav.getToastAlert(messages.CART_CLEARED_TOAST)).toBeVisible();
    await expect(cartPage.emptyCartHeading).toHaveText(messages.EMPTY_CART_HEADING);
    await expect(cartPage.startShoppingLink).toBeVisible();
    await expect(cartPage.cartItemsList).toBeHidden();
    await expect(cartPage.orderSummary).toBeHidden();
    await expect(headerNav.cartLink).toHaveAccessibleName('Cart, 0 items');
    await expect(headerNav.cartCountBadge).toBeHidden();

    const storage = await cartPage.getCartStorage();
    expect(storage.raw).toBe('[]');
  });

  test('TC-CART-013: Populated cart persists across page.reload() and navigation across /, /products, and /cart @smoke', async ({
    authenticatedPage,
    productsPage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-013',
      story: 'Cart Persistence Across Navigation & Reload',
      severity: 'blocker',
    });

    const { primaryId, primaryQty, secondaryId, secondaryQty, totalUnits, subtotal } =
      cartData.PERSISTENCE_CASE;

    // 1. Add 2 units of 7 Cups Sweet and 1 unit of Karam Podi on /products
    await productsPage.navigate();
    await productsPage.incrementCardQuantity(primaryId, primaryQty - 1);
    await productsPage.addProductToCart(primaryId);
    await productsPage.addProductToCart(secondaryId);

    // 2. Navigate to Home and verify badge persists
    await headerNav.goHome();
    await expect(authenticatedPage).toHaveURL(urls.HOME_PAGE, { timeout: env.timeouts.navigation });
    await expect(headerNav.cartCountBadge).toHaveText(String(totalUnits));

    // 3. Open /cart and trigger full page reload
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
    await cartPage.reload();

    // 4. Verify session, items, quantities, subtotal, and badge survive reload
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
    await expect(authenticatedPage).toHaveTitle(messages.CART_PAGE_TITLE);
    await expect(headerNav.cartCountBadge).toHaveText(String(totalUnits));
    await expect(cartPage.getQuantityValue(primaryId)).toHaveText(String(primaryQty));
    await expect(cartPage.getQuantityValue(secondaryId)).toHaveText(String(secondaryQty));
    await expect(cartPage.subtotal).toHaveText(subtotal);
  });

  test('TC-CART-014: End-to-End /products -> Add -> /cart -> Continue Shopping -> Proceed to Checkout carries summary to /checkout @smoke', async ({
    authenticatedPage,
    productsPage,
    headerNav,
    cartPage,
    checkoutPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-014',
      story: 'End-to-End Cart to Checkout Flow',
      severity: 'blocker',
    });

    const { SEVEN_CUPS_SWEET, KARAM_PODI } = cartData.PRODUCTS;
    const { subtotal, delivery, total } = cartData.EXACT_BOUNDARY_PAIR;

    // 1. Add 7 Cups Sweet on /products and verify below-threshold summary in /cart
    await productsPage.navigate();
    await productsPage.addProductToCart(SEVEN_CUPS_SWEET.id);
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
    await expect(cartPage.deliveryCharge).toHaveText(messages.STANDARD_DELIVERY_FEE);
    await expect(cartPage.grandTotal).toHaveText(cartData.UNDER_THRESHOLD_SINGLE.singleQtyTotal);

    // 2. Click Continue Shopping to return to /products and add Karam Podi
    await cartPage.clickContinueShopping();
    await expect(authenticatedPage).toHaveURL(urls.PRODUCT_PAGE, { timeout: env.timeouts.navigation });
    await productsPage.waitUntilLoaded();
    await productsPage.addProductToCart(KARAM_PODI.id);

    // 3. Return to /cart, verify FREE delivery at ₹500, and proceed to Checkout
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
    await expect(cartPage.subtotal).toHaveText(subtotal);
    await expect(cartPage.deliveryCharge).toHaveText(delivery);
    await expect(cartPage.grandTotal).toHaveText(total);

    await cartPage.clickProceedToCheckout();

    // 4. Verify Checkout page, breadcrumb, and carried-over Cart Summary
    await expect(authenticatedPage).toHaveURL(urls.CHECKOUT_PAGE, { timeout: env.timeouts.navigation });
    await expect(authenticatedPage).toHaveTitle(messages.CHECKOUT_PAGE_TITLE);
    await expect(checkoutPage.breadcrumb).toContainText('Home');
    await expect(checkoutPage.breadcrumb).toContainText('Cart');
    await expect(checkoutPage.breadcrumb).toContainText('Checkout');
    await expect(checkoutPage.getSummaryLineItem(SEVEN_CUPS_SWEET.name, 1)).toBeVisible();
    await expect(checkoutPage.getSummaryLineItem(KARAM_PODI.name, 1)).toBeVisible();
    await expect(checkoutPage.getSummaryTotalAmount(total)).toBeVisible();
  });

  test('TC-CART-015: Clicking Buy Now navigates to /checkout?buyNow=<id>&qty=<qty> without altering pk_cart', async ({
    authenticatedPage,
    homePage,
    headerNav,
    cartPage,
    checkoutPage,
    cartData,
    urls,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-015',
      story: 'Buy Now Bypass Isolation',
      severity: 'critical',
    });

    const {
      cartItemId,
      buyNowItemId,
      buyNowItemName,
      buyNowQty,
      buyNowUnitPrice,
      buyNowTotal,
    } = cartData.BUY_NOW_CASE;

    // 1. Add 7 Cups Sweet to existing cart on Home
    await homePage.addProductToCart(cartItemId);
    await expect(headerNav.cartCountBadge).toHaveText('1');

    // 2. Click Buy Now on Boorelu card
    await homePage.clickBuyNow(buyNowItemId);
    await expect(authenticatedPage).toHaveURL(urls.buyNowCheckout(buyNowItemId, buyNowQty), {
      timeout: env.timeouts.navigation,
    });

    // 3. Verify Checkout Cart Summary shows only Boorelu while pk_cart & badge stay intact
    await expect(checkoutPage.getSummaryLineItem(buyNowItemName, buyNowQty)).toBeVisible();
    await expect(checkoutPage.getSummaryPriceText(buyNowUnitPrice)).toBeVisible();
    await expect(checkoutPage.getSummaryTotalAmount(buyNowTotal)).toBeVisible();
    await expect(headerNav.cartCountBadge).toHaveText('1');

    const storage = await cartPage.getCartStorage();
    expect(storage.items).toHaveLength(1);
    expect(storage.items[0].product.id).toBe(cartItemId);
    expect(storage.items[0].quantity).toBe(1);

    // 4. Open /cart and confirm only 7 Cups Sweet is present
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
    await expect(cartPage.getCartItem(cartItemId)).toBeVisible();
    await expect(cartPage.getCartItem(buyNowItemId)).toBeHidden();
  });

  test('TC-CART-016: Out-of-Stock Gutti Vankaya Pickle disables Add to Cart and Buy Now on /products and /product/7', async ({
    authenticatedPage,
    productsPage,
    productDetailPage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-016',
      story: 'Out-of-Stock Cart Guardrails',
      severity: 'critical',
    });

    const { id } = cartData.PRODUCTS.GUTTI_VANKAYA_PICKLE;

    // 1. Verify Out-of-Stock card controls on /products
    await productsPage.navigate();
    await expect(productsPage.getOutOfStockBadge(id)).toHaveText(messages.OUT_OF_STOCK_LABEL);
    await expect(productsPage.getDeliveryEstimate(id)).toContainText(messages.OUT_OF_STOCK_DELIVERY);
    await expect(productsPage.getBuyNowButton(id)).toBeDisabled();
    await expect(productsPage.getAddToCartButton(id)).toBeDisabled();

    // 2. Navigate to /product/7 and verify Out-of-Stock alert and disabled CTAs
    await productsPage.openProductDetails(id);
    await expect(authenticatedPage).toHaveURL(urls.productDetail(id), {
      timeout: env.timeouts.navigation,
    });
    await expect(productDetailPage.outOfStockOverlay).toHaveText(messages.OUT_OF_STOCK_LABEL);
    await expect(productDetailPage.outOfStockAlert).toHaveText(messages.OUT_OF_STOCK_ALERT);
    await expect(productDetailPage.buyNowButton).toBeDisabled();
    await expect(productDetailPage.addToCartButton).toBeDisabled();

    // 3. Verify cart remains empty
    await expect(headerNav.cartLink).toHaveAccessibleName('Cart, 0 items');
    const storage = await cartPage.getCartStorage();
    expect(storage.items).toEqual([]);
  });

  test('TC-CART-017: Direct /cart navigation and footer Cart link while unauthenticated redirect to /login', async ({
    page,
    loginPage,
    headerNav,
    cartPage,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-017',
      story: 'Unauthenticated Route Protection',
      severity: 'blocker',
    });

    // 1. Attempt direct navigation to /cart without authentication
    await cartPage.navigate();
    await expect(page).toHaveURL(urls.LOGIN_PAGE, { timeout: env.timeouts.navigation });
    await expect(page).toHaveTitle(messages.LOGIN_PAGE_TITLE);
    await expect(loginPage.usernameTextbox).toBeVisible();

    // 2. Click footer Quick Links Cart link and verify user remains on /login
    await headerNav.openCartFromFooter();
    await expect(page).toHaveURL(urls.LOGIN_PAGE, { timeout: env.timeouts.navigation });
    await expect(loginPage.signInButton).toBeVisible();
  });

  test('TC-CART-018: Malformed JSON in localStorage.pk_cart renders empty cart UI with zero uncaught page errors', async ({
    authenticatedPage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-018',
      story: 'Corrupted Cart Storage Resilience',
      severity: 'normal',
    });

    const pageErrors = [];
    authenticatedPage.on('pageerror', (err) => pageErrors.push(err.message));

    // 1. Corrupt localStorage.pk_cart and navigate to /cart
    await cartPage.setRawCartStorage(cartData.CORRUPT_CART_JSON);
    await cartPage.navigate();

    // 2. Verify graceful fallback to empty cart with zero page errors
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
    await expect(cartPage.emptyCartHeading).toHaveText(messages.EMPTY_CART_HEADING);
    await expect(headerNav.cartLink).toHaveAccessibleName('Cart, 0 items');
    expect(pageErrors).toEqual([]);
  });

  test('TC-CART-021: Cart add, update, remove, and clear emit zero console errors, page errors, and failed requests', async ({
    authenticatedPage,
    productsPage,
    headerNav,
    cartPage,
    cartData,
    urls,
    messages,
    env,
  }) => {
    await attachAllureMetadata({
      tmsId: 'TC-CART-021',
      story: 'Cart Telemetry & Stability',
      severity: 'normal',
    });

    const consoleErrors = [];
    const pageErrors = [];
    const failedResponses = [];

    authenticatedPage.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    authenticatedPage.on('pageerror', (err) => pageErrors.push(err.message));
    authenticatedPage.on('response', (res) => {
      if (res.status() >= 400) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    const { SEVEN_CUPS_SWEET, KARAM_PODI } = cartData.PRODUCTS;

    // 1. Open empty /cart
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
    await expect(cartPage.emptyCartHeading).toHaveText(messages.EMPTY_CART_HEADING);

    // 2. Navigate to /products and add 2 items
    await cartPage.clickStartShopping();
    await expect(authenticatedPage).toHaveURL(urls.PRODUCT_PAGE, { timeout: env.timeouts.navigation });
    await productsPage.waitUntilLoaded();
    await productsPage.addProductToCart(SEVEN_CUPS_SWEET.id);
    await productsPage.addProductToCart(KARAM_PODI.id);

    // 3. Open /cart and exercise increment, decrement, remove, and Clear Cart
    await headerNav.openCart();
    await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
    await cartPage.incrementItemQuantity(SEVEN_CUPS_SWEET.id, 1);
    await cartPage.decrementItemQuantity(SEVEN_CUPS_SWEET.id, 1);
    await cartPage.removeItem(KARAM_PODI.id);
    await cartPage.clearCart();
    await expect(cartPage.emptyCartHeading).toHaveText(messages.EMPTY_CART_HEADING);

    // 4. Verify zero console errors, page errors, or failed HTTP responses
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);
  });
});
