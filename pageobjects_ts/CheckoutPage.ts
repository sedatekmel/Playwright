import {test,Page,Locator} from '@playwright/test'

export class CheckoutPage {
    page:Page;
    creditCardNum :Locator;
    creditCardMonth  :Locator;
    creditCardYear  :Locator;
    creditCardCVV  :Locator;
    creditCardOwnerFullName  :Locator;
    couponCodeInput  :Locator;
    applyCouponBtn  :Locator;
    isAppliedCouponCodeText  :Locator;
    country  :Locator;
    countryDropdown  :Locator;
    dropdownCountries  :Locator;
    submitBtn  :Locator;

    constructor(page:Page) {
        this.page = page;
        this.creditCardNum = this.page.locator('.form__cc input.text-validated')
        this.creditCardMonth = this.page.locator('.ddl').first();
        this.creditCardYear = this.page.locator('.ddl').last();
        this.creditCardCVV = this.page.locator('.small input').first();
        this.creditCardOwnerFullName = this.page.locator("div.field:has(.title:has-text('Name on Card')) input");
        this.couponCodeInput = this.page.locator("[name='coupon']");
        this.applyCouponBtn = this.page.locator("[type='submit']");
        this.isAppliedCouponCodeText = this.page.locator('p.mt-1');
        this.country = this.page.locator("[placeholder*='Country']");
        this.countryDropdown = this.page.locator('.ta-results span ');
        this.dropdownCountries = this.page.locator('.ta-results button ');
        this.submitBtn = this.page.locator('.action__submit')
    }
    async setPersonalInformation(couponCode:string) {
        //kredi kartı bilgileri
        await this.creditCardNum.fill("5250 6161 7575 1234"); //kart no
        await this.creditCardMonth.selectOption("09"); //ay
        await this.creditCardYear.selectOption("27"); //yıll
        await this.creditCardCVV.fill("888"); //cvv
        await this.creditCardOwnerFullName.fill("Sedat Ekmel"); //**name on card
        await this.couponCodeInput.fill(couponCode); //kupon kodu
        await this.applyCouponBtn.click(); //kupon kontrol buton
        await this.isAppliedCouponCodeText.waitFor();
    }

    async setShippingInformation(email:string) {
      await  this.country.pressSequentially("tur");//pressSequentially harfleri tek tek girer. fill direkt kelimeyi yapıştırır.  
        //await page.locator("[placeholder*='Country']").pressSequentially("tur", { delay: 150 });
        //t yaz → 150 ms bekle → u yaz → 150 ms bekle → r yaz.
       await  this.countryDropdown.first().waitFor();

        const optionsCount = await this.dropdownCountries.count();
        for (let i = 0; i < optionsCount; i++) {
            if (await this.dropdownCountries.nth(i).textContent() === " Turkey") {
                await this.dropdownCountries.nth(i).click();
                break;
            }
        }
        //expect(await page.locator("label[type='text']")).toHaveText(email);
        await this.submitBtn.click();
    }
}
module.exports = { CheckoutPage };