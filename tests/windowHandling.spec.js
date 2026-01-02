const { test, expect, chromium, firefox } = require('@playwright/test');

test.describe('Multiple Window Handles using BrinToFront & WaitForEvent', () => {

    test('Creation of Page', async () => {
        const browser = await chromium.launch();
        const context1 = await browser.newContext(); //Window

        let page1 = await context1.newPage();
        await page1.goto('https://www.facebook.com/');

        let page2 = await context1.newPage();
        await page2.goto('https://www.instagram.com/');

        let page3 = await context1.newPage();
        await page3.goto('https://testautomationpractice.blogspot.com/');

        const context2 = await browser.newContext(); //Window
        let page = await context2.newPage();
        await page.goto('https://in.bookmyshow.com/explore/home/chennai');
        //await page.pause();
        //await page3.pause();

        const allPages = await context1.pages();
        console.log(allPages.length);
        await allPages[2].fill('#name', 'Jivita');
        await allPages[0].fill('#email', 'Jivita0429@gmail.com');
        await page2.bringToFront();
        await page2.screenshot({ path: 'Screenshots/insta.jpg', fullPage: true })
        await page2.waitForTimeout(2000);
    });

    test('Myntra tabs', async () => {
        const browser = await chromium.launch();
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://www.myntra.com/');
        await page.waitForTimeout(2000);
        await page.hover("(//a[text()='Home'])[1]");
        await page.waitForTimeout(2000);
        await page.click("//a[text()='Clocks']");
        await expect(page).toHaveURL("https://www.myntra.com/clocks");
        await page.waitForTimeout(2000);
        let product = await page.locator("//h4[text()='Digital Table Clock']");
        await product.scrollIntoViewIfNeeded();
        await page.waitForTimeout(3000); // current tab

        const nextTabSwitch = context.waitForEvent('page');

        await product.click(); // new tab opens

        let nextTab = await nextTabSwitch;
        await nextTab.waitForTimeout(3000);
        const title = await nextTab.title();
        await expect(nextTab).toHaveTitle(title);
        await nextTab.screenshot({ path: 'Screenshots/Clock.jpg' });
        await nextTab.waitForTimeout(2000);
        await page.bringToFront();
        await page.waitForTimeout(2000);


    });




})