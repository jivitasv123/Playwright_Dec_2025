import {test , expect} from '@playwright/test';

test('File Upload Test', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/');    
    const filePath = 'C:\\Users\\jivit\\Jivita\\TOPICS\\Functions.txt';
    await page.setInputFiles('#singleFileInput', filePath);
    await page.waitForTimeout(4000);

    const filePaths = ['C:\\Users\\jivit\\Jivita\\TOPICS\\Difference between Playwright and Selenium.docx',
    'C:\\Users\\jivit\\Jivita\\TOPICS\\Functions.txt' , 'C:\\Users\\jivit\\Downloads\\1000071536.jpg']
    
    await page.setInputFiles('#multipleFileInput', filePaths);
    await page.waitForTimeout(4000);

    await page.setInputFiles('#multipleFilesInput', []);
    await page.waitForTimeout(4000);    





});