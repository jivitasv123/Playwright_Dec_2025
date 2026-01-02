import{test , expect} from '@playwright/test';

test.only('Single Dropdwon', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
   await page.locator('#country').selectOption('Canada'); //bytext
   await page.waitForTimeout(2000);
    await page.selectOption('#country', 'india'); //byvalue
       await page.waitForTimeout(2000);

    await page.selectOption('#country', {index:5}); //by index

    const AllOptions = await page.locator('#country option')
    await expect(AllOptions).toHaveCount(10)

    const totalOptions = await page.$$('#country option')
    console.log("Total number of options in dropdown: "+ totalOptions.length);
    await expect(totalOptions.length).toBe(10);
});

test('Multiple Dropdown', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
   let colors =await page.locator('#colors');
    let optionsToBeSelected = ['Red', 'Green', 'Blue'];
    await colors.selectOption(optionsToBeSelected);
    await page.waitForTimeout(2000);

    const text =await colors.textContent();
    await expect(text).toContain('Red');
    await expect(text.includes('Green')).toBeTruthy();

    

   
});