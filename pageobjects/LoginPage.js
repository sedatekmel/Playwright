class LoginPage {

    constructor(page) {
        this.page = page;
        this.email = this.page.locator('#userEmail');
        this.password = this.page.locator('#userPassword');
        this.loginBtn = this.page.locator('#login');
       
    }

    async goTo() {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    async validLogin(email, password) {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginBtn.click();
    }
}

module.exports = { LoginPage };