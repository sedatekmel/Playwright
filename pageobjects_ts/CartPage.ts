import {test,expect,Locator,Page} from '@playwright/test';

export class CartPage {

    cartList:Locator;
    checkoutBtn:Locator;
    page:Page;


    constructor(page:Page) {
        this.page=page;
        this.cartList=this.page.locator("div li");
        this.checkoutBtn=this.page.locator("button:has-text('Checkout')")
    }
    async isVisibleProduct(productName:string) {
        await this.cartList.first().waitFor(); // ilk section yüklenene kadar bekle
       
        let bool:Boolean;
        bool = await this.page.locator("h3:has-text('" + productName + "')").isVisible(); //görünüyor mu
        return bool;
    }
    
    async navigateCheckoutPage() {
        await this.checkoutBtn.click();
    }

}
module.exports={CartPage};



