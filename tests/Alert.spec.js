const{test, expect}=require('@playwright/test');

test('Simple Alert', async({page})=>{
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');  

  //Enable
  page.on('dialog', async popup => {
   let type = await popup.type();
   awaitexpect(type).toBe('alert');
   let msge = await popup.message();
   expect(msge).toBe('I am a JS Alert');
   await page.waitForTimeout(2000);
   await popup.accept();
  })

  //Trigger 
    await page.click('text=Click for JS Alert');
    await page.waitForTimeout(2000);
    const result = await page.locator('#result').textContent();
    expect(result).toBe('You successfully clicked an alert');
});