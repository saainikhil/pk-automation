import logger from '../utils/Logger.js';

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(url, options = {}) {
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { timeout: 30_000, ...options });
  }

  async getPageTitle() {
    return await this.page.title();
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  async reload(options = {}) {
    await this.page.reload(options);
  }

  async isNavigationLinkVisible(linkText) {
    return await this.page.getByRole('link', { name: linkText }).isVisible();
  }
}

export default BasePage;
