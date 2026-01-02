import { test, expect } from '@playwright/test';

test('Login test with retries', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/');

    await page.fill('#username', 'student2');
    await page.fill('#password', 'Password123');

    await page.click('#submit');

    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');
    await expect(page.locator('text=Congratulations')).toBeVisible();



});
