import {test,Page,Locator} from '@playwright/test'

export class DashboardPage {

    page:Page;
    products:Locator;
    cart:Locator;

    constructor(page:Page) {
        this.page = page;
        this.products = this.page.locator('.card-body');
        this.cart = this.page.locator("[routerlink*='cart']");
    }
    
    async searchProductAddCart(productName:string) {
        
        await this.products.first().waitFor(); //ilk ürün yüklenene kadar bekle.
        const count = await this.products.count(); //ürünlerin sayısını alır
        for (let i = 0; i < count; i++) {

            if (await this.products.nth(i).locator("b").textContent() === productName) {
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }
    async navigateToCart() {
        await this.cart.click();
    }
}

module.exports={DashboardPage};