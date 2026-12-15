import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import orderFood from '../pages/orderFood.js';
import LoginPage from '../pages/LoginPage.js';
import LoginData from '../testData/LoginData.json' with { type: 'json' };
import URLS from '../constants/urls.js';

Given('the user is on the home page', async function () {
    this.loginPage = new LoginPage(this.page);
    this.orderFoodPage = new orderFood(this.page);

    await this.page.goto(URLS.LOGIN_PAGE, { timeout: 30000 });
    await this.loginPage.login(
        LoginData.VALID_USER.username,
        LoginData.VALID_USER.password
    );

    await this.page.goto(URLS.HOME_PAGE, { timeout: 30000 });
    await expect(this.page).toHaveURL(URLS.HOME_PAGE);
});

When('the user click on the order food tab', async function () {
    await this.orderFoodPage.clickOrderFood();
});