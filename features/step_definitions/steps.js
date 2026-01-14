const { Given, When, Then } = require('@cucumber/cucumber')
const { POManager } = require('../../pageobjects/POManager')
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');

Given('a login yo Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {

    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username, password);

});

When('Add {string} to Cart', async function (productName) {
    const dashboardPage = this.poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateToCart();//sepete tıkla.
});

Then('verify {string} is displayed in the Cart', async function (productName) {
    const cartPage = this.poManager.getCartPage();
    expect(await cartPage.isVisibleProduct(productName)).toBeTruthy();
    await cartPage.navigateCheckoutPage();
});

When('Enter valid details and Place the Order by {string}', { timeout: 100 * 1000 }, async function (username) {


    const checkoutPage = this.poManager.getCheckoutPage();
    await checkoutPage.setShippingInformation(username);
    this.orderId = await this.page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    this.orderIdNum = this.orderId.split("|")[1].trim();
    console.log(this.orderIdNum);
});

Then('Verify order in present in the OrderHistory', async function () {
    await this.page.locator("button[routerlink*='myorders']").click();
    await this.page.locator("tbody .ng-star-inserted").first().waitFor();
    const rows = this.page.locator("tbody .ng-star-inserted");
    const rowsCount = await rows.count();
    for (let i = 0; i < rowsCount; i++) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (rowOrderId.includes(this.orderIdNum)) {
            await rows.locator('.btn-primary').nth(i).click();
            break;
        }
    }
    await this.page.locator('.col-text').waitFor();
    const orderIdDetails = await this.page.locator('.col-text').textContent();
    expect(this.orderIdNum.includes(orderIdDetails)).toBeTruthy()
});

Given('a login yo Ecommerce2 application with {string} and {string}', async function (username, password) {
    const userName = this.page.locator('#username');
    const password2 = this.page.locator("[type='password']");
    const signInBtn = this.page.locator('#signInBtn');
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise");
    console.log(await this.page.title());
    await userName.fill(username);
    await password2.fill(password);
    await signInBtn.click();
});


Then('Verify Error message is displayed', async function () {
    console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
});





