const{test , expect} = require('@playwright/test');

test.skip('Assertions Demo' , async ({page}) => {

await page.goto('https://demo.nopcommerce.com/');

let url = await page.url();
//URL Assertion
await expect(page).toHaveURL(url);  
//Title Assertion
await expect.soft(page).toHaveTitle('nopCommerce demo store');

//Logo Assertion
let logo =await page.getByAltText('nopCommerce demo store');
await expect(logo).toBeVisible();

await page.goto('https://www.instagram.com/')
let login = await page.locator('//button[@type="submit"]');
//Login Button Assertion
await expect(login).toBeDisabled();

await page.getByLabel('Phone number, username, or email').fill('testuser');
await page.getByLabel('Password').fill('testpassword');
//Re-validate Login Button Assertion
await expect(login).toBeEnabled();

});



test('CheckBox' , async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('#male') .check();
    await page.waitForTimeout(3000);

    await expect(page.locator('#male')).toBeChecked();
    let female = await page.locator('#female');
    
    let femaleCh = await female.isChecked();
    expect(femaleCh).toBeFalsy();

    await expect(female).not.toBeChecked();

    let checkboxes = await page.$$('//label[@for="days"]/parent::div/descendant::input');
    // let count = await checkboxes.count();
    // console.log("Total Checkboxes: " + count);

    // for(let checkbox of checkboxes){
    //     await checkbox.check();
    //     await page.waitForTimeout(1000);
    // }

        let checkbox = await page.locator('//label[@for="days"]/parent::div/descendant::input');
        await checkbox.nth(0).check();
        await page.waitForTimeout(1000);
        await checkbox.nth(2).check();
        await page.waitForTimeout(1000);
        await checkbox.nth(4).check();
        await page.waitForTimeout(1000);


        //await checkbox.filter({hasText:'Monday'}).uncheck();

        const selectedCheckboxes = [
            page.locator('#friday'),        
            page.locator('#sunday'),
        ];
        for (const checkbox of selectedCheckboxes) {
         await checkbox.check();
         await page.waitForTimeout(1000);
        }
});


