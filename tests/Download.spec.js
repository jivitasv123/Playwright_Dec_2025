import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';
import os from 'os';

test('Download file from DemoQA', async ({ page }) => {


    await page.goto('https://demoqa.com/upload-download');


    //os is a Node.js module that gives info about your operating system.
    //os.homedir() returns the home directory of the current user.

    const savePath = path.join(os.homedir(), 'Documents', 'DownloadSucc.jpeg');

    //path.join() is a Node.js method
    //sampleFile.jpeg' is the name you want the downloaded file to have.

    // Initiate download
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloadButton').click();

    const download = await downloadPromise;
    await download.saveAs(savePath);

    // Validate file exists
    expect(fs.existsSync(savePath)).toBe(true);

    //fs.existsSync(savePath) is a Node.js function that checks if a file exists at the given path.





});
