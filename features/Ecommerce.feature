Feature: Ecommerce validations

    @Regression
    Scenario: Placing the Order
        Given a login yo Ecommerce application with "sedatekmel1@gmail.com" and "Kartal-15"
        When  Add "ADIDAS ORIGINAL 1" to Cart
        Then verify "ADIDAS ORIGINAL" is displayed in the Cart
        When Enter valid details and Place the Order by "sedatekmel1@gmail.com"
        Then Verify order in present in the OrderHistory 
