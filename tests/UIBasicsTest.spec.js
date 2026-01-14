const { test, expect } = require('@playwright/test');

test('Browser Context Playwright Test', async ({ browser }) => {

    //chrome -plugins/cookies
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    console.log(await page.title());
});

test('Page Playwright Test', async ({ page }) => {

    await page.goto("https://www.google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

});

test('Login Playwright Test', async ({ page }) => {

    const username = page.locator('#username');
    const password = page.locator("[type='password']");
    const signInBtn = page.locator('#signInBtn');
    const cardTitles = page.locator('.card-body a');

    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    console.log(await page.title());

    await username.fill("rahulshetty");
    await password.fill("learning");
    await signInBtn.click();

    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");

    await username.fill("rahulshettyacademy");
    await signInBtn.click();
    // console.log(await cardTitles.first().textContent());
    //console.log(await cardTitles.nth(1).textContent());
    console.log(await cardTitles.allTextContents())

});

test('Login Auth Test', async ({ page }) => {


    const email = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    const loginBtn = page.locator('#login');
    const titles = page.locator('.card-body b');

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await email.fill("sedatekmel1@gmail.com");
    await password.fill("Kartal-15");
    await loginBtn.click();

    //await page.locator(".card-body b").first().waitFor();  waitFor sadece tek bir elementin dönüşünü bekler.
    await page.waitForLoadState("networkidle"); //tüm network çağrıları tamamlanana kadar bekler
    console.log(await titles.allTextContents()); //auto waiting allTextContents i kapsamaz bu yüzden yukarıdaki beklemeler yapıldı. Yoksa liste boş dönüyor.



});

test('UI Components Test', async ({ page }) => {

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
    await expect(documentLink).toHaveAttribute("class", "blinkingText1");
    //await page.pause();



});

test('Child Windows Handle', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    const username = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    const documentLink = page.locator("[href*='documents-request']");

    const [newPage] = await Promise.all(
        [
            context.waitForEvent('page'), //listen for any new page pending,rejected,fulflled
            documentLink.click(),
        ]
    )//new page is opened

    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@");
    const domain =arrayText[1].split(" ")[0];
    //console.log(domain);

    await page.locator('#username').fill(domain);
    console.log(await page.locator('#username').inputValue()); //textContent()->DOM'daki değerleri alır defaultta gelen. inputValue()--> sonradan girilen dinamik değeri alır.

});


