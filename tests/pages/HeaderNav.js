import BasePage from './basePage.js';
import logger from '../utils/Logger.js';

class HeaderNav extends BasePage {
  constructor(page) {
    super(page);

    this.homeLink = page.getByTestId('nav-home');
    this.orderFoodLink = page.getByTestId('nav-order-food');
    this.cartLink = page.getByTestId('nav-cart-btn');
    this.cartCountBadge = page.getByTestId('cart-count-badge');
    this.footerCartLink = page.getByRole('contentinfo').getByRole('link', { name: '🛒 Cart' });
    this.profileMenuButton = page.getByTestId('profile-icon-btn');
    this.profileMenu = page.getByRole('menu');
    this.logoutButton = this.profileMenu.getByRole('menuitem', { name: 'Logout' });
  }

  async goHome() {
    logger.info('Navigating to Home via header navigation');
    await this.homeLink.click();
  }

  async goToOrderFood() {
    logger.info('Navigating to Order Food via header navigation');
    await this.orderFoodLink.click();
  }

  async openCart() {
    logger.info('Opening Cart page via header Cart button');
    await this.cartLink.click();
  }

  async openCartFromFooter() {
    logger.info('Opening Cart page via footer Quick Links');
    await this.footerCartLink.click();
  }

  getToastAlert(expectedText) {
    return this.page.getByRole('alert').filter({ hasText: expectedText }).last();
  }

  async openProfileMenu() {
    logger.info('Opening profile menu');
    await this.profileMenuButton.click();
  }

  getProfileGreeting(username) {
    return this.profileMenu.getByText(`Hi, ${username}`);
  }

  async logout() {
    logger.info('Logging out via profile menu');
    const isMenuVisible = await this.profileMenu.isVisible().catch(() => false);
    if (!isMenuVisible) {
      await this.openProfileMenu();
    }
    await this.logoutButton.click();
  }
}

export default HeaderNav;
