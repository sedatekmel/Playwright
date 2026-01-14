class CartPage {

    constructor(page) {
        this.page=page;
        this.cartList=this.page.locator("div li");
        this.checkoutBtn=this.page.locator("button:has-text('Checkout')")
    }
    async isVisibleProduct(productName) {
        await this.cartList.first().waitFor(); // ilk section yüklenene kadar bekle
        const bool = await this.page.locator("h3:has-text('" + productName + "')").isVisible(); //görünüyor mu
        return bool;
    }
    
    async navigateCheckoutPage() {
        await this.checkoutBtn.click();
    }

}
module.exports={CartPage};



