import CatalogPage from './CatalogPage.js';
import URLS from '../constants/urls.js';
import MESSAGES from '../constants/messages.js';

/**
 * Page Object for the Order Food (/products) catalog page.
 */
class ProductsPage extends CatalogPage {
  constructor(page) {
    super(page);

    this.breadcrumb = page.getByTestId('breadcrumb');
    this.heading = page.getByRole('heading', { name: 'Order Food', level: 1 });
    this.productGrid = page.getByTestId('product-grid');
    this.loadingText = page.getByText(MESSAGES.LOADING_PRODUCTS_TEXT);
  }

  async navigate() {
    await this.goto(URLS.PRODUCT_PAGE);
    await this.waitUntilLoaded();
  }

  async waitUntilLoaded() {
    await this.loadingText.waitFor({ state: 'hidden' });
    await this.productGrid.waitFor({ state: 'visible' });
  }
}

export default ProductsPage;
