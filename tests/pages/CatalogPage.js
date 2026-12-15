import BasePage from './basePage.js';
import logger from '../utils/Logger.js';

/**
 * Shared product-card locators and actions reused by HomePage and ProductsPage.
 */
class CatalogPage extends BasePage {
  constructor(page) {
    super(page);
  }

  getProductCard(productId) {
    return this.page.getByTestId(`product-card-${productId}`);
  }

  getProductTitleLink(productId) {
    return this.page.getByTestId(`product-name-link-${productId}`);
  }

  getCardDecreaseQtyButton(productId) {
    return this.page.getByTestId(`card-qty-dec-${productId}`);
  }

  getCardIncreaseQtyButton(productId) {
    return this.page.getByTestId(`card-qty-inc-${productId}`);
  }

  getCardQuantityValue(productId) {
    return this.page.getByTestId(`card-qty-${productId}`);
  }

  getAddToCartButton(productId) {
    return this.page.getByTestId(`add-to-cart-${productId}`);
  }

  getBuyNowButton(productId) {
    return this.page.getByTestId(`buy-now-${productId}`);
  }

  getOutOfStockBadge(productId) {
    return this.page.getByTestId(`oos-overlay-${productId}`);
  }

  getDeliveryEstimate(productId) {
    return this.page.getByTestId(`delivery-${productId}`);
  }

  async incrementCardQuantity(productId, times = 1) {
    logger.info(`Incrementing card quantity for product ${productId} (${times}x)`);
    const increaseBtn = this.getCardIncreaseQtyButton(productId);
    for (let i = 0; i < times; i += 1) {
      await increaseBtn.click();
    }
  }

  async addProductToCart(productId) {
    logger.info(`Adding product ${productId} to cart from catalog card`);
    await this.getAddToCartButton(productId).click();
  }

  async clickBuyNow(productId) {
    logger.info(`Clicking Buy Now for product ${productId}`);
    await this.getBuyNowButton(productId).click();
  }

  async openProductDetails(productId) {
    logger.info(`Opening product detail page for product ${productId}`);
    await this.getProductTitleLink(productId).click();
  }
}

export default CatalogPage;
