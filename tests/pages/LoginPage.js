import logger from '../utils/Logger.js';

class LoginPage {
  constructor(page) {
    this.page = page;

    this.usernameTextbox = page.getByPlaceholder('Enter username');
    this.passwordTextbox = page.getByPlaceholder('Enter password');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }

  async enterUsername(username) {
    logger.info(`Entering Username : ${username}`);
    await this.usernameTextbox.fill(username);
  }

  async enterPassword(password) {
    logger.info(`Entering Password: ${password}`);
    await this.passwordTextbox.fill(password);
  }

  async clickSignIn() {
    logger.info('Clicking Sign In Button');
    await this.signInButton.click();
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickSignIn();
  }

  async getUsernamePlaceholder() {
    return await this.usernameTextbox.getAttribute('placeholder');
  }

  async getPasswordPlaceholder() {
    return await this.passwordTextbox.getAttribute('placeholder');
  }

  async getSignInButtonLabel() {
    return await this.signInButton.innerText();
  }

  async isPasswordMasked() {
    return (await this.passwordTextbox.getAttribute('type')) === 'password';
  }

  async isLoginButtonEnabled() {
    return await this.signInButton.isEnabled();
  }

  async getPageTitle() {
    return await this.page.title();
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  async isLoginFormVisible() {
    return (
      await this.usernameTextbox.isVisible() &&
      await this.passwordTextbox.isVisible() &&
      await this.signInButton.isVisible()
    );
  }

  async isNavigationLinkVisible(linkText) {
    return await this.page.getByRole('link', { name: linkText }).isVisible();
  }
}

export default LoginPage;
