const { test, expect } = require('@playwright/test');
const { text } = require('stream/consumers');

test('@Web Playwright GetBy Test', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click(); //checkbox
    await page.getByLabel("Employed").check(); //radiobutton
    await page.getByLabel("Gender").selectOption("Female"); //dropdown
    await page.getByPlaceholder("Password").fill("abc123"); //placeholder 
   
    await page.getByRole("button", { name: 'Submit' }).click(); //Submit isminde button rolü
    expect(await page.getByText("Success! The Form has been submitted successfully!.").isVisible()).toBeTruthy(); //Text
    await page.getByRole("link", { name: "Shop" }).click(); //Shop isminde Link rolü
    await page.locator("app-card").filter({ hasText: 'Nokia Edge' }).getByRole('button', { name: 'Add' }).click(); //app-cardları getir bunu filtrele çıkan cardda Add isminde button rolü
    
});