exports.CartPage = class CartPage {

    constructor(page) {
        this.page = page;
        this.cartLink = '#cartur';
        this.cartTableRows = 'tr.success';

        // Cart table
        this.cartRows = page.locator("#tbodyid tr");


        // Buttons
        this.placeOrderBtn = page.locator("button", { hasText: "Place Order" });
        this.purchaseBtn = page.locator("button", { hasText: "Purchase" });
        this.okBtn = page.locator("button", { hasText: "OK" });

        // Form fields (Place Order modal)
        this.nameInput = page.locator("#name");
        this.countryInput = page.locator("#country");
        this.cityInput = page.locator("#city");
        this.cardInput = page.locator("#card");
        this.monthInput = page.locator("#month");
        this.yearInput = page.locator("#year");


    }


    async getItems() {
        await this.page.locator(this.cartLink).click();
        await this.page.waitForSelector(this.cartTableRows);
        const count = await this.cartRows.count();
        const items = [];

        for (let i = 0; i < count; i++) {
            const row = this.cartRows.nth(i);
            const title = (await row.locator("td:nth-child(2)").textContent()).trim();
            const price = (await row.locator("td:nth-child(3)").textContent()).trim();
            items.push({ title, price });
        }

        return items;
    }


    async placeOrder(details) {
        await this.placeOrderBtn.click();

        await this.nameInput.fill(details.name);
        await this.countryInput.fill(details.country);
        await this.cityInput.fill(details.city);
        await this.cardInput.fill(details.card);
        await this.monthInput.fill(details.month);
        await this.yearInput.fill(details.year);

        await this.purchaseBtn.click();
    }



    async confirmOk() {
        await this.okBtn.click();
    }


}