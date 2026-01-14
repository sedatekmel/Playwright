Feature: Ecommerce validations

    @Validations
    Scenario Outline: Placing the Order
        Given a login yo Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username              | password  |
            | rahulshetty           | learning  |
            | sedatekmel1@gmail.com | Kartal-15 |






