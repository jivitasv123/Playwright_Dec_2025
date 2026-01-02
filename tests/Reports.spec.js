import { test, expect } from '@playwright/test';


// TEST 1 — Positive Login (Pass)

test('Login - valid credentials (PASS)', async ({ page }) => {
    await test.step('Open login page', async () => {
        await page.goto('https://practicetestautomation.com/practice-test-login/');
    });

    await test.step('Enter valid credentials', async () => {
        await page.fill('#username', 'student');
        await page.fill('#password', 'Password123');
        await page.click('#submit');
    });

    await test.step('Verify success', async () => {
        await expect(page).toHaveURL(/logged-in-successfully/);
        await expect(page.locator('text=Congratulations')).toBeVisible();
    });
});



// TEST 2 — Negative Login (Fail)

test('Login - invalid credentials (FAIL)', async ({ page }) => {
    await test.step('Open login page', async () => {
        await page.goto('https://practicetestautomation.com/practice-test-login/');
    });

    await test.step('Enter valid credentials', async () => {
        await page.fill('#username', 'student12');
        await page.fill('#password', 'Password123');
        await page.click('#submit');
    });

    await test.step('Verify success', async () => {
        await expect(page).toHaveURL(/logged-in-successfully/);
        await expect(page.locator('text=Congratulations')).toBeVisible();
    });
});


//
// TEST 3 — Flaky test (Retry visible in Allure)
//
test('Flaky UI loading example', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

    await page.click('button');   // Start loading

    // ❗ Too strict timeout — sometimes fails
    await expect(page.locator('#finish')).toHaveText('Hello World!', { timeout: 1000 });
});



// TEST 4 — Skipped test

test.skip('Feature not ready yet (SKIPPED)', async () => {
    // This test is skipped and will not run
});



// TEST 5 — Add screenshot + custom step

test('Screenshot', async ({ page }) => {

    await page.goto('https://www.myntra.com/');
    await page.waitForTimeout(5000);

    await page.screenshot({ path: 'Screenshots/myntraPage.jpg' }); //ScreenSize
    await page.waitForTimeout(2000);
    await page.screenshot({ path: 'Screenshots/Fullpage.jpg', fullPage: true }) //FullPage
    await page.waitForTimeout(2000);
    let logo = await page.locator("//a[contains(@class,'-headerLogo ')]");
    await logo.screenshot({ path: 'Screenshots/logo.jpg' }); //Element Screenshot


})
