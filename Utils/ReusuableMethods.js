exports.BrowserUtils = class BrowserUtils {

    // -------------------------------
    // MOUSE ACTIONS
    // -------------------------------
    static async hover(page, selector) {
        await page.locator(selector).hover();
    }

    static async click(page, selector, options = {}) {
        await page.locator(selector).waitFor({ state: 'visible', timeout: 5000 });
        await page.locator(selector).click(options);
    }

    static async rightClick(page, selector) {
        await page.locator(selector).click({ button: 'right' });
    }

    static async doubleClick(page, selector) {
        await page.locator(selector).dblclick();
    }

    static async dragAndDrop(page, sourceSelector, targetSelector) {
        await page.locator(sourceSelector).dragTo(page.locator(targetSelector));
    }

    // -------------------------------
    // KEYBOARD ACTIONS
    // -------------------------------
    static async typeText(page, selector, text, options = {}) {
        await page.locator(selector).fill('');
        await page.locator(selector).type(text, options);
    }

    static async pressKey(page, selector, key) {
        await page.locator(selector).press(key);
    }

    static async keyboardShortcut(page, keys) {
        await page.keyboard.press(keys);
    }

    // -------------------------------
    // DROPDOWN ACTIONS
    // -------------------------------
    static async selectByValue(page, selector, value) {
        await page.locator(selector).selectOption({ value });
    }

    static async selectByLabel(page, selector, label) {
        await page.locator(selector).selectOption({ label });
    }

    static async selectByIndex(page, selector, index) {
        await page.locator(selector).selectOption({ index });
    }

    // -------------------------------
    // ALERT / DIALOG HANDLING
    // -------------------------------
    static async handleDialog(page, accept = true) {
        page.once('dialog', async dialog => {
            accept ? await dialog.accept() : await dialog.dismiss();
        });
    }

    static async getDialogText(page) {
        return new Promise(resolve => {
            page.once('dialog', async dialog => {
                const message = dialog.message();
                await dialog.dismiss();
                resolve(message);
            });
        });
    }

    // -------------------------------
    // FRAME / IFRAME HANDLING
    // -------------------------------
    static async switchToFrame(page, frameSelector) {
        return page.frameLocator(frameSelector);
    }

    // -------------------------------
    // WINDOW / TAB HANDLING
    // -------------------------------
    static async switchToNewPage(context, actionCallback) {
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            actionCallback()
        ]);
        await newPage.waitForLoadState();
        return newPage;
    }

    static async switchToPageByTitle(context, title) {
        for (const p of context.pages()) {
            if ((await p.title()).includes(title)) return p;
        }
        return null;
    }

    static async switchToPageByIndex(context, index) {
        return context.pages()[index];
    }

    // -------------------------------
    // SCROLL ACTIONS
    // -------------------------------
    static async scrollToElement(page, selector) {
        await page.locator(selector).scrollIntoViewIfNeeded();
    }

    static async scrollBy(page, x = 0, y = 0) {
        await page.evaluate(([scrollX, scrollY]) => window.scrollBy(scrollX, scrollY), [x, y]);
    }

    static async scrollToBottom(page) {
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    }

    static async scrollToTop(page) {
        await page.evaluate(() => window.scrollTo(0, 0));
    }

    static async wheelScroll(page, x = 0, y = 100) {
        await page.mouse.wheel(x, y);
    }

    // -------------------------------
    // DOWNLOAD / UPLOAD FILES
    // -------------------------------
    static async downloadFile(page, selector, savePath) {

        const downloadPromise = page.waitForEvent('download');
        await page.locator(selector).click();
        // Wait for the download to complete
        const download = await downloadPromise;
        await download.saveAs(savePath);
        return savePath;
    }

    static async uploadFile(page, selector, filePath) {
        await page.locator(selector).setInputFiles(filePath);
    }

    // -------------------------------
    // WAIT METHODS
    // -------------------------------
    static async waitForVisible(page, selector, timeout = 5000) {
        await page.locator(selector).waitFor({ state: 'visible', timeout });
    }

    static async waitForHidden(page, selector, timeout = 5000) {
        await page.locator(selector).waitFor({ state: 'hidden', timeout });
    }

    static async waitForClickable(page, selector, timeout = 5000) {
        await this.waitForVisible(page, selector, timeout);
        await page.locator(selector).waitFor({ state: 'attached', timeout });
    }

    static async waitForNetworkIdle(page, timeout = 5000) {
        await page.waitForLoadState('networkidle', { timeout });
    }

    // -------------------------------
    // GET ELEMENT INFO
    // -------------------------------
    static async getText(page, selector) {
        await this.waitForVisible(page, selector);
        const text = await page.locator(selector).textContent();
        return text?.trim();
    }

    static async getCount(page, selector) {
        await page.locator(selector).waitFor({ state: 'attached' });
        return await page.locator(selector).count();
    }

    static async isVisible(page, selector) {
        return await page.locator(selector).isVisible();
    }
};
