exports.HomePage = class HomePage {


    constructor(page) {
        this.page = page;
        this.productTitles = 'h4.card-title a';
        this.addToCartButton = "//a[text()='Add to cart']";
    }

    async addProductsToCart(productNames) {

        this.page.on("dialog", async (dialog) => {
            await dialog.accept();
        });

        for (const name of productNames) {

            // Open product
            await this.page.locator(this.productTitles, { hasText: name }).click();

            // Click Add to Cart
            await this.page.locator(this.addToCartButton).click();

            // Wait a moment for alert
            await this.page.waitForTimeout(1000);

            // Go back to homepage
            await this.page.click("#nava");   // clicking on DEMOBLAZE logo
        }
    }

}