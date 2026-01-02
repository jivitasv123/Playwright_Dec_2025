const { test, expect } = require('@playwright/test');


test('Single DropDown', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator("//select[@id='country']").selectOption('France')  //By Text

    await page.waitForTimeout(3000);

    await page.locator("//select[@id='country']").selectOption({ index: 3 }) //By Index
    await page.waitForTimeout(3000);

    await page.locator("//select[@id='country']").selectOption('india')  //By Value
    await page.waitForTimeout(3000);

    await page.selectOption("//select[@id='country']", 'Australia')  //Alternative Approach

    await page.waitForTimeout(3000);

})


test('Multiple Dropdown', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.waitForTimeout(3000);

    let colors = await page.locator("//select[@id='colors']");

    let toSelectOptions = ['Red', 'Green', 'Yellow'];

    await colors.selectOption(toSelectOptions);

    await page.waitForTimeout(3000);


})











test('Text', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    let countries = await page.$$("//select[@id='country']/child::option");

    for (let x of countries) {
        let data = await x.textContent();
        console.log(data)
    }

    let fruits = ["apple", "mango", "banana", "orange"]
    for (let fruit of fruits) {
        console.log(fruit.toUpperCase())
    }

})
