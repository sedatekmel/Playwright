
import{test,expect} from '@playwright/test';
import { POManager } from '../pageobjects_ts/POManager'
import { customTest } from '../utils_ts/testbase'

//JSON--> String -->JS Object şeklinde dönüşüm yapılmalı.

let dataset:any;
dataset = JSON.parse(JSON.stringify(require("../utils/PlaceOrderTestData.json")));

for (const data of dataset) {
    test(`E-commerce E2E Test for ${data.productName}`, async ({ page }) => {

        const poManager = new POManager(page);

        const loginPage = poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(data.email, data.password);

        await page.waitForLoadState("networkidle"); //tüm network çağrıları tamamlanana kadar bekler

        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProductAddCart(data.productName);
        await dashboardPage.navigateToCart();//sepete tıkla.

        const cartPage = poManager.getCartPage();
        expect(await cartPage.isVisibleProduct(data.productName)).toBeTruthy();
        await cartPage.navigateCheckoutPage();

        const checkoutPage = poManager.getCheckoutPage();
        await checkoutPage.setPersonalInformation(data.couponCode);
        expect(await page.locator('p.mt-1')).toHaveText("* Coupon Applied");

        await checkoutPage.setShippingInformation(data.email);

        await expect(await page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");

        const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
        const orderIdNum = orderId.split("|")[1].trim();
        console.log(orderIdNum);

        await page.locator("button[routerlink*='myorders']").click();
        await page.locator("tbody .ng-star-inserted").first().waitFor();
        const rows = page.locator("tbody .ng-star-inserted");
        const rowsCount = await rows.count();
        for (let i = 0; i < rowsCount; i++) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (rowOrderId.includes(orderIdNum)) {
                await rows.locator('.btn-primary').nth(i).click();
                break;
            }
        }
        await page.locator('.col-text').waitFor();
        const orderIdDetails = await page.locator('.col-text').textContent();
        expect(orderIdNum.includes(orderIdDetails)).toBeTruthy();
    });
}

customTest('E-commerce E2E Test Fixture', async ({ page,testDataForOrder }) => {

        const poManager = new POManager(page);
        const loginPage = poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(testDataForOrder.email, testDataForOrder.password);
        await page.waitForLoadState("networkidle"); //tüm network çağrıları tamamlanana kadar bekler

        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProductAddCart(testDataForOrder.productName);
        await dashboardPage.navigateToCart();//sepete tıkla.

        const cartPage = poManager.getCartPage();
        expect(await cartPage.isVisibleProduct(testDataForOrder.productName)).toBeTruthy();
        await cartPage.navigateCheckoutPage();

        const checkoutPage = poManager.getCheckoutPage();
        await checkoutPage.setPersonalInformation(testDataForOrder.couponCode);
        expect(await page.locator('p.mt-1')).toHaveText("* Coupon Applied");

        await checkoutPage.setShippingInformation(testDataForOrder.email);

        await expect(await page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");

        let orderId:any;
        orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
        const orderIdNum = orderId.split("|")[1].trim();
        console.log(orderIdNum);

        await page.locator("button[routerlink*='myorders']").click();
        await page.locator("tbody .ng-star-inserted").first().waitFor();
        const rows = page.locator("tbody .ng-star-inserted");
        const rowsCount = await rows.count();
        for (let i = 0; i < rowsCount; i++) {
            let rowOrderId:any;
            rowOrderId = await rows.nth(i).locator("th").textContent();
            if (rowOrderId.includes(orderIdNum)) {
                await rows.locator('.btn-primary').nth(i).click();
                break;
            }
        }
        await page.locator('.col-text').waitFor();
        const orderIdDetails = await page.locator('.col-text').textContent();
        expect(orderIdNum.includes(orderIdDetails)).toBeTruthy();
});