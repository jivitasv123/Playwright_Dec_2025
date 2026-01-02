

import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage'
import { HomePage } from '../Pages/HomePage'
import { CartPage } from '../Pages/CartPage'


test('POM Demo', async ({ page }) => {



    const lp = new LoginPage(page); //Object Creation
    await lp.clickLoginLink('https://www.demoblaze.com/');
    await lp.Login('Jivita', '12345');

    const hp = new HomePage(page);
    await hp.addProductsToCart([
        "Samsung galaxy s6",
        "Nokia lumia 1520",
        "Sony xperia z5"
    ]);

    const cp = new CartPage(page);
    const items = await cp.getItems();
    console.log("Items in Cart:", items);


    await cp.placeOrder({
        name: "Jivita",
        country: "India",
        city: "Chennai",
        card: "4111111111111111",
        month: "12",
        year: "2026"
    });


    await cp.confirmOk();








});  