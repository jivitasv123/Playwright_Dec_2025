

exports.LoginPage = class LoginPage {

    constructor(page) {
        this.page = page;
        this.LoginLink = '#login2'
        this.usernameInput = '#loginusername'
        this.passwordInput = '#loginpassword'
        this.loginButton = "//button[text()='Log in']"
    }

    async clickLoginLink(url) {
        await this.page.goto(url)
    }

    async Login(username, password) {
        await this.page.locator(this.LoginLink).click();
        await this.page.locator(this.usernameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.locator(this.loginButton).click();
    }



}