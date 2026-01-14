const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');

test('Login and verify iphone X is present on shop page', async ({ page }) => {
    // navigate to the requested login page
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    // fill username/password - use multiple fallback selectors to tolerate small markup differences
    await page.fill("input#username, input[name='username'], input#userEmail, input[name='userEmail']", 'rahulshettyacademy');
    await page.fill("input#password, input[name='password'], input#userPassword, input[name='userPassword']", 'learning');

    // check the checkbox if present
    const checkbox = page.locator("input[type='checkbox'], input#terms, input[name='remember']");
    if (await checkbox.count() > 0) await checkbox.first().check();

    // click Sign In and wait for navigation to shop page
    const signInSelectors = [
        "button[type='submit']",
        "input[value='Sign In']",
        "button:has-text(\"Sign In\")",
        "text='Sign In'"
    ];
    let clicked = false;
    await Promise.all([
        page.waitForURL('**/angularpractice/shop'),
        (async () => {
            for (const sel of signInSelectors) {
                const loc = page.locator(sel);
                if (await loc.count() > 0) {
                    await loc.first().click();
                    clicked = true;
                    break;
                }
            }
            if (!clicked) throw new Error('Sign In button not found with known selectors');
        })()
    ]);

    // use POManager / DashboardPage locators to look for products
    const poManager = new POManager(page);
    const dashboard = poManager.getDashboardPage();

    await page.waitForLoadState('networkidle');
    await dashboard.products.first().waitFor({ state: 'visible', timeout: 15000 });
    console.log('Current URL after login:', page.url());
    const count = await dashboard.products.count();
    let found = false;
    for (let i = 0; i < count; i++) {
        const contains = await dashboard.products.nth(i).locator("text=iphone X").count();
        if (contains > 0) { found = true; break; }
    }

    expect(found).toBeTruthy();
});
