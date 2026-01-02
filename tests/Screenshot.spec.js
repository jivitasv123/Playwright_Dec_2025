import{test , expect} from '@playwright/test'

test('Screenshot' , async({page})=>{

await page.goto('https://www.myntra.com/');
await page.waitForTimeout(5000);

await page.screenshot({path:'Screenshots/myntraPage.jpg'}); //ScreenSize
await page.waitForTimeout(2000);
await page.screenshot({path: 'Screenshots/Fullpage.jpg' , fullPage:true}) //FullPage
await page.waitForTimeout(2000);
let logo = await page.locator("//a[contains(@class,'-headerLogo ')]");
await logo.screenshot({path: 'Screenshots/logo.jpg'}); //Element Screenshot


})