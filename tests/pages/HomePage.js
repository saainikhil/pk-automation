import CatalogPage from './CatalogPage.js';
import URLS from '../constants/urls.js';

/**
 * Page Object for the Home page (/) and Best Sellers product cards.
 */
class HomePage extends CatalogPage {
  constructor(page) {
    super(page);

    this.bestSellersHeading = page.getByRole('heading', { name: 'Best Sellers', level: 2 });
    this.viewAllProductsLink = page.getByRole('link', { name: 'View All Products →' });
  }

  async navigate() {
    await this.goto(URLS.HOME_PAGE);
  }
}

export default HomePage;
