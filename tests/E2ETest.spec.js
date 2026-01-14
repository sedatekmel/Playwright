const { test, expect } = require('@playwright/test');

test('@Web E-commerce E2E Test', async ({ page }) => {

    const productName = 'ADIDAS ORIGINAL';
    const emailText = 'sedatekmel1@gmail.com';
    const email = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    const loginBtn = page.locator('#login');
    const products = page.locator('.card-body');
    const dropdownCountries = page.locator('.ta-results button ');

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.waitForLoadState("networkidle"); //loginde flaky case vardı bazen email ve password gelmediği için eklendi.
    await email.fill(emailText);
    await password.fill("Kartal-15");
    await loginBtn.click();
    await page.waitForLoadState("networkidle"); //tüm network çağrıları tamamlanana kadar bekler
    await products.first().waitFor(); //ilk ürün yüklenene kadar bekle.
    const count = await products.count(); //ürünlerin sayısını alır
    for (let i = 0; i < count; i++) {

        if (await products.nth(i).locator("b").textContent() === productName) {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click(); //sepete tıkla.
    await page.locator("div li").first().waitFor(); // ilk section yüklenene kadar bekle
    const bool = await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible(); //görünüyor mu
    expect(bool).toBeTruthy();

    await page.locator("button:has-text('Checkout')").click();

    //kredi kartı bilgileri
    await page.locator('.form__cc input.text-validated').fill("5250 6161 7575 1234"); //kart no
    await page.locator('.ddl').first().selectOption("09"); //ay
    await page.locator('.ddl').last().selectOption("27"); //yıll
    await page.locator('.small input').first().fill("888"); //cvv
    await page.locator("div.field:has(.title:has-text('Name on Card')) input").fill("Sedat Ekmel"); //**name on card
    await page.locator("[name='coupon']").fill('rahulshettyacademy'); //kupon kodu
    await page.locator("[type='submit']").click(); //kupon kontrol buton
    await page.locator('p.mt-1').waitFor();
    await expect(page.locator('p.mt-1')).toHaveText("* Coupon Applied");

    await page.locator("[placeholder*='Country']").pressSequentially("tur");//pressSequentially harfleri tek tek girer. fill direkt kelimeyi yapıştırır.  
    //await page.locator("[placeholder*='Country']").pressSequentially("tur", { delay: 150 });
    //t yaz → 150 ms bekle → u yaz → 150 ms bekle → r yaz.
    await page.locator('.ta-results span ').first().waitFor();

    const optionsCount = await dropdownCountries.count();
    for (let i = 0; i < optionsCount; i++) {
        if (await dropdownCountries.nth(i).textContent() === " Turkey") {
            await dropdownCountries.nth(i).click();
            break;
        }
    }
    await expect(page.locator("label[type='text']")).toHaveText(emailText);
    await page.locator('.action__submit').click();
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