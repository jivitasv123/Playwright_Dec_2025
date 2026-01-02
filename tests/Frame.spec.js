const{test,expect}=require('@playwright/test');

test('Frame Handling', async({page})=>{
  await page.goto('https://letcode.in/frame');

//USING FRAME LOCATOR
//await page.locator("//input[@name='fname']").fill('Jivita');

await page.frameLocator("#firstFr").locator("input[name='fname']").fill('Jivita'); //Approach 1

  //const ParentFrames = page.frameLocator("#firstFr"); //Approach 2
  //await ParentFrames.locator("input[name='lname']").fill('S V')
  //await page.waitForTimeout(2000);

//USING FRAME METHOD - URL , NAME  
 let childFrame = await page.frame({url:'https://letcode.in/innerframe'});
 await childFrame.locator("input[name='email']").fill('jivita@gmail.com');

 await expect.soft(childFrame.locator("input[name='email']")).toHaveValue('yahoo.com');
 await page.waitForTimeout(2000);

 await childFrame.parentFrame();

 await page.frame({name:'firstFr'})
 .locator("input[name='lname']").fill('Switched from child to Parent Frame');



 await page.waitForTimeout(2000);
 await page.mainFrame();
 await page.click("//a[text()='Contact']")

  await page.waitForTimeout(2000);
  await expect(page.url()).toContain('contact');

  

});