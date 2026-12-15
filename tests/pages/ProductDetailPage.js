import BasePage from './basePage.js';
import logger from '../utils/Logger.js';
import URLS from '../constants/urls.js';

/**
 * Page Object for the Product Detail (/product/:id) page.
 */
class ProductDetailPage extends BasePage {
  constructor(page) {
    super(page);

    this.breadcrumb = page.getByTestId('breadcrumb');
    this.productName = page.getByTestId('product-detail-name');
    this.decreaseQtyButton = page.getByTestId('detail-qty-dec');
    this.qtyValue = page.getByTestId('detail-qty-value');
    this.increaseQtyButton = page.getByTestId('detail-qty-inc');
    this.buyNowButton = page.getByTestId('detail-buy-now');
    this.addToCartButton = page.getByTestId('detail-add-cart');
    this.outOfStockOverlay = page.getByTestId('oos-overlay-detail');
    this.outOfStockAlert = page.getByTestId('out-of-stock-alert');
  }

  async navigate(productId) {
    await this.goto(URLS.productDetail(productId));
  }

  async addToCart() {
    logger.info('Adding product to cart from Product Detail page');
    await this.addToCartButton.click();
  }
}

export default ProductDetailPage;
