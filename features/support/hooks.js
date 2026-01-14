const playwright = require('@playwright/test');
const { POManager } = require('../../pageobjects/POManager')
const { Before, After, BeforeStep, AfterStep, Status } = require('@cucumber/cucumber')

Before(async function () {
    //Her senaryodan önce çalışır.
    const browser = await playwright.chromium.launch({
        headless: false
    });
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
});

After(function () {
    //Her senaryodan sonra çalışır.
    console.log("I am last to execute")

});

BeforeStep(function () {
    //Senaryodaki her stepten önce çalışır.

});

AfterStep(async function ({ result }) {
    //Senaryodaki her stepten sonra çalışır.
    //Bu stepte fail eden steplerin screenshotlarını yakayabiliriz.

    if (result.status === Status.FAILED) {
        await this.page.screenshot({ path: 'screenshot1.png' });
    }
});