import BasePage from './basePage.js';
import URLS from '../constants/urls.js';

/**
 * Page Object for the Checkout (/checkout) page.
 */
class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);

    this.breadcrumb = page.getByTestId('breadcrumb');
    this.heading = page.getByRole('heading', { name: 'Checkout', level: 1 });
    this.cartSummarySidebar = page.getByTestId('checkout-sidebar');
  }

  async navigate() {
    await this.goto(URLS.CHECKOUT_PAGE);
  }

  getSummaryLineItem(productName, qty) {
    return this.cartSummarySidebar.getByText(`${productName} × ${qty}`);
  }

  getSummaryPriceText(amountText) {
    return this.cartSummarySidebar.getByText(amountText, { exact: true });
  }

  getSummaryTotalAmount(totalText) {
    return this.cartSummarySidebar.getByText(totalText, { exact: true }).last();
  }
}

export default CheckoutPage;
