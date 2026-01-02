const {test , expect}  = require('@playwright/test'); //Node js
 //or
 //import{test , expect} from '@playwright/test';//js ES  module adv

 test('Login fb' , async ({page}) => {
  
  await page.goto('https://www.facebook.com/');
  await page.waitForTimeout(3000);
 });
 
 