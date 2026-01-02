const{test, expect} = require('@playwright/test');

test('Amazon Search Test', async ({page}) => {
    await page.goto('https://www.amazon.com/'); 
    
     let search = await page.getByRole('searchbox');
     await search.fill('Laptop');
     await page.waitForTimeout(4000);


    await page.goto('https://www.flipkart.com/');
    await page.getByPlaceholder('Search for Products, Brands and More').fill('iPhone 13');
    await page.waitForTimeout(4000);
    await page.locator('[type=text]').clear();
    await page.waitForTimeout(4000);

    await page.getByTitle('Search for Products, Brands and More').fill('iPhone 14 Pro Max');
    await page.waitForTimeout(4000);


});