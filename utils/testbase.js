const base = require('@playwright/test');

exports.customTest = base.test.extend(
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