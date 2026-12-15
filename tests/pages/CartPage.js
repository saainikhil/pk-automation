import BasePage from './basePage.js';
import logger from '../utils/Logger.js';
import URLS from '../constants/urls.js';

/**
 * Page Object for the Shopping Cart (/cart) page.
 */
class CartPage extends BasePage {
  constructor(page) {
    super(page);

    this.breadcrumb = page.getByTestId('breadcrumb');
    this.heading = page.getByRole('heading', { level: 1 });
    this.emptyCartContainer = page.getByTestId('empty-cart');
    this.emptyCartHeading = this.emptyCartContainer.getByRole('heading', { level: 2 });
    this.startShoppingLink = page.getByTestId('start-shopping-btn');
    this.cartItemsList = page.getByTestId('cart-items-list');
    this.continueShoppingLink = page.getByTestId('continue-shopping-btn');
    this.clearCartButton = page.getByTestId('clear-cart-btn');
    this.orderSummary = page.getByTestId('cart-summary');
    this.subtotal = page.getByTestId('cart-subtotal');
    this.deliveryCharge = page.getByTestId('delivery-charge');
    this.grandTotal = page.getByTestId('cart-grand-total');
    this.proceedToCheckoutButton = page.getByTestId('proceed-to-checkout-btn');
    this.freeDeliveryPrompt = this.orderSummary.getByText(/Add ₹\d+ more for FREE delivery/);
  }

  async navigate() {
    await this.goto(URLS.CART_PAGE);
  }

  getEmptyCartMessage(expectedText) {
    return this.emptyCartContainer.getByText(expectedText);
  }

  getCartItem(productId) {
    return this.page.getByTestId(`cart-item-${productId}`);
  }

  getDecreaseQtyButton(productId) {
    return this.page.getByTestId(`qty-decrease-${productId}`);
  }

  getIncreaseQtyButton(productId) {
    return this.page.getByTestId(`qty-increase-${productId}`);
  }

  getQuantityValue(productId) {
    return this.page.getByTestId(`qty-value-${productId}`);
  }

  getItemTotal(productId) {
    return this.page.getByTestId(`item-total-${productId}`);
  }

  getRemoveItemButton(productId) {
    return this.page.getByTestId(`remove-item-${productId}`);
  }

  getItemUnitMath(productId, unitPrice, qty) {
    return this.getCartItem(productId).getByText(`₹${unitPrice} × ${qty}`);
  }

  async clickStartShopping() {
    logger.info('Clicking Start Shopping link on empty cart page');
    await this.startShoppingLink.click();
  }

  async clickContinueShopping() {
    logger.info('Clicking Continue Shopping link on cart page');
    await this.continueShoppingLink.click();
  }

  async clickProceedToCheckout() {
    logger.info('Proceeding to Checkout from cart page');
    await this.proceedToCheckoutButton.click();
  }

  async incrementItemQuantity(productId, times = 1) {
    logger.info(`Incrementing cart quantity for product ${productId} (${times}x)`);
    const increaseBtn = this.getIncreaseQtyButton(productId);
    for (let i = 0; i < times; i += 1) {
      await increaseBtn.click();
    }
  }

  async decrementItemQuantity(productId, times = 1) {
    logger.info(`Decrementing cart quantity for product ${productId} (${times}x)`);
    const decreaseBtn = this.getDecreaseQtyButton(productId);
    for (let i = 0; i < times; i += 1) {
      await decreaseBtn.click();
    }
  }

  async removeItem(productId) {
    logger.info(`Removing product ${productId} from cart`);
    await this.getRemoveItemButton(productId).click();
  }

  async clearCart() {
    logger.info('Clearing all items from cart');
    await this.clearCartButton.click();
  }

  async getCartStorage() {
    return await this.page.evaluate(() => {
      const raw = localStorage.getItem('pk_cart');
      if (!raw) {
        return { raw, items: [] };
      }
      try {
        const parsed = JSON.parse(raw);
        return { raw, items: Array.isArray(parsed) ? parsed : [] };
      } catch {
        return { raw, items: [] };
      }
    });
  }

  async setRawCartStorage(rawValue) {
    logger.info('Setting raw localStorage.pk_cart value for resilience verification');
    await this.page.evaluate((value) => {
      localStorage.setItem('pk_cart', value);
    }, rawValue);
  }
}

export default CartPage;
