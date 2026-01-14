import { LoginPage } from "./LoginPage";
import { DashboardPage } from "./DashboardPage"
import { CartPage } from "./CartPage";
import { CheckoutPage } from "./CheckoutPage";
import { Page } from "@playwright/test";


export class POManager {

    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;

    constructor(page:Page) {
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.cartPage = new CartPage(page);
        this.checkoutPage = new CheckoutPage(page);
    }

    getLoginPage() {
        return this.loginPage;
    }
    getDashboardPage() {
        return this.dashboardPage;
    }
    getCartPage() {
        return this.cartPage;
    }
    getCheckoutPage() {
        return this.checkoutPage;
    }

}

module.exports = { POManager }