const { test, expect } = require('@playwright/test')

test('MouseActions', async ({ page }) => {

    await page.goto('https://www.myntra.com/');
    await page.waitForTimeout(2000);
    await page.hover("(//a[text()='Home'])[1]");
    await page.waitForTimeout(2000);
    await page.click("//a[text()='Clocks']");
    await expect(page).toHaveURL("https://www.myntra.com/clocks");
    await page.waitForTimeout(2000);

    await page.locator("//input[@placeholder='Search for products, brands and more']").fill("bags");
    await page.waitForTimeout(2000);
    await page.dblclick("//input[@placeholder='Search for products, brands and more']");
    await page.waitForTimeout(2000);
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(3000);
    await page.mouse.wheel(0, -600);

    let product = await page.locator("//h4[text()='Digital Table Clock']");
    await product.scrollIntoViewIfNeeded();
    await page.waitForTimeout(3000);

    await page.screenshot({ path: 'Screenshots/clock.png' })
    // await page.click("//a[text()='Clocks']" ,{button:'right'});

})

test.only('DRAG&DROP', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.fill('#name', "Jivita");
    await page.keyboard.press('Tab');
    await page.waitForTimeout(3000);

    await page.keyboard.type('jivita0429@gmail.com')
    await page.keyboard.press('Tab');
    await page.waitForTimeout(3000);
    await page.keyboard.type('987654321', { delay: 100 });
    await page.keyboard.press('Tab');
    await page.waitForTimeout(3000);
    await page.keyboard.insertText('Chennai - 600106');
    await page.waitForTimeout(5000);

    await page.locator("//h2[text()='Drag and Drop']").scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);

    let source = await page.locator('#draggable');
    let target = await page.locator('#droppable');
    //await source.dragTo(target); //Approach1
    await page.dragAndDrop('#draggable', '#droppable') //Approach 2
    await page.waitForTimeout(2000);

    await page.click('selector', { button: 'right' })

})