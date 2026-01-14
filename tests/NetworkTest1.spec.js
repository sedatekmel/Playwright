
const { test, expect, request } = require('@playwright/test');
const { APiUtils } = require('../Utils/APiUtils');
const loginPayLoad = { userEmail: "sedatekmel1@gmail.com", userPassword: "Kartal-15" };
const orderPayLoad = { orders: [{ country: "Spain", productOrderedId: "68a961459320a140fe1ca57a" }] };
let response;
const fakePayLoadOrders = { data: [], message: "No Orders" };

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext, loginPayLoad);
    response = await apiUtils.createOrder(orderPayLoad);

});

//create order is success
test('@API Network Fake Response Test', async ({ page }) => {
    page.addInitScript(value => {

        window.localStorage.setItem('token', value);
    }, response.token);
    await page.goto("https://rahulshettyacademy.com/client");

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoadOrders);
            route.fulfill(
                {
                    response,
                    body,
                });
            //intercepting response -APi response-> { playwright fakeresponse}->browser->render data on front end
        });

    await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")

    console.log(await page.locator(".mt-4").textContent());

});