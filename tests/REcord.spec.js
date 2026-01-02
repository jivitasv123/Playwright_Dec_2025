import { test, expect } from '@playwright/test';

test('Different Locators Example', async ({ page }) => {

    await page.goto('https://www.demoblaze.com/index.html');
    await page.locator('id=login2').click();
    await page.locator('#loginusername').fill('Ranjitho');
    await page.fill("//input[@id='loginpassword']", '12345');
    await page.click("//button[normalize-space()='Log in']");
    const logout = page.locator("//a[@id='logout2']");
    await expect(logout).toBeVisible();

}
)


test("Keyboard Actions", async ({ page }) => {
    await page.goto('https://translate.google.co.in/?sl=auto&tl=en&op=translate')
    await page.locator("//textarea[@aria-label='Source text']").fill('Mindset is everything')


    // Keyboard Action Ctrl + A (select all the text)
    await page.keyboard.press('Control+A')

    // Keyboard Action Ctrl + C (Copy the text)
    await page.keyboard.press('Control+C')

    // Keyboard Action for TAB 
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')

    // Keyboard Action Ctrl + V (Paste the text)
    await page.keyboard.press('Control+V')

    await page.waitForTimeout(2000)
}
)