const { test, expect } = require('@playwright/test');
const { request } = require('http');

test('Network Abort Test', async ({ page }) => {

    page.route('**/*.css', route => route.abort()); //.css ile başlayan istekleri abort eder. CSS yüklenmez.
    page.route('**/*.{jpg,png,jpeg}', route => route.abort()); //.jpg, .png, .jpeg uzantılı dosyaları abort eder. Sayfada resimler yüklenmez.

    page.on('request', request => console.log(request.url()));
    page.on('response', response => console.log(response.url(), response.status()));

    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    const username = page.locator('#username');
    const signInBtn = page.locator('#signInBtn');
    const dropdown = page.locator('select.form-control');
    const documentLink = page.locator("[href*='documents-request']");

    await dropdown.selectOption("Consultant");
    await page.locator('.radiotextsty').last().click();
    await page.locator('#okayBtn').click();
    console.log(await page.locator('.radiotextsty').last().isChecked());
    await expect(page.locator('.radiotextsty').last()).toBeChecked();

    await page.locator('#terms').click();
    await expect(page.locator('#terms')).toBeChecked(); //checked
    //await page.pause();
    await page.locator('#terms').uncheck(); //unchecked
    expect(await page.locator('#terms').isChecked()).toBeFalsy(); //checkbox false ise pass, true ise fail
    await expect(documentLink).toHaveAttribute("class", "blinkingText");
    //await page.pause();



});