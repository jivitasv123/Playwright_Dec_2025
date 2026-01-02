

import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage'
import { HomePage } from '../Pages/HomePage'
import { CartPage } from '../Pages/CartPage'
import testData from '../testData.json'


test('POM Demo', async ({ page }) => {

    const lp = new LoginPage(page);
    await lp.clickLoginLink(testData.login.url);
    await lp.Login(testData.login.username, testData.login.password);

    const hp = new HomePage(page);
    await hp.addProductsToCart(testData.products);

    const cp = new CartPage(page);
    const items = await cp.getItems();
    await expect(items.length).toBeGreaterThan(0);
    await cp.placeOrder(testData.order);
    await cp.confirmOk();



});  