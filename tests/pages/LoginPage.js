import BasePage from './basePage.js';
import logger from '../utils/Logger.js';
import URLS from '../constants/urls.js';

class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.usernameTextbox = page.getByPlaceholder('Enter username');
    this.passwordTextbox = page.getByPlaceholder('Enter password');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }

  async navigate() {
    await this.goto(URLS.LOGIN_PAGE);
  }

  async enterUsername(username) {
    logger.info(`Entering Username : ${username ? username : '(empty)'}`);
    await this.usernameTextbox.fill(username);
  }

  async enterPassword(password) {
    logger.info(`Entering Password: ${password ? '[REDACTED]' : '(empty)'}`);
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

  async submitWithEnter() {
    logger.info('Submitting login form with Enter key');
    await this.passwordTextbox.press('Enter');
  }

  getErrorBanner(expectedText) {
    return this.page.getByText(expectedText);
  }

  async getFieldValidationState(field) {
    const target = field === 'password' ? this.passwordTextbox : this.usernameTextbox;
    return await target.evaluate((el) => ({
      valid: el.validity.valid,
      valueMissing: el.validity.valueMissing,
      validationMessage: el.validationMessage,
    }));
  }

  async getAuthStorageState() {
    return await this.page.evaluate(() => ({
      loggedIn: localStorage.getItem('pk_logged_in'),
      username: localStorage.getItem('pk_username'),
    }));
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

  async isLoginFormVisible() {
    return (
      await this.usernameTextbox.isVisible() &&
      await this.passwordTextbox.isVisible() &&
      await this.signInButton.isVisible()
    );
  }
}

export default LoginPage;
