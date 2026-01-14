import { test as baseTest } from '@playwright/test'

interface TestDataForOrder {

    productName: string;
    email: string;
    password: string;
    couponCode: string;
};

export const customTest = baseTest.extend<{ testDataForOrder: TestDataForOrder }>(
    {
        testDataForOrder:
        {
            productName: "ADIDAS ORIGINAL",
            email: "sedatekmel1@gmail.com",
            password: "Kartal-15",
            couponCode: "rahulshettyacademy"
        }
    }
)