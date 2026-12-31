import { test, expect } from "../Fixture/loginFixture.js";
import { Inventory } from "../Pages/SauceDemopages/InventoryPage.js";
import { Cart } from "../Pages/SauceDemopages/CartPage.js";
import { Checkout } from "../Pages/SauceDemopages/CheckoutPage.js";
import { MESSAGES, ROUTES } from "../utils/constant.js";
import { RandomData } from "../utils/randomdata.js";

test("TC_CHECKOUT_01 — Complete order with valid customer info @smoke", async ({ loginpage, inventory, cart, checkout }) => {
    await inventory.addtoCart("Sauce Labs Backpack");
    await inventory.cartpageLink();
    await cart.clickCheckout();
    await checkout.customerDetail("John", "Doe", "12345");
    await checkout.validatetitle();
    await checkout.continueButton();
    await checkout.verifycheckouttitle();


})

test("TC_CHECKOUT_SUMMARY_02 — Order summary total = subtotal + tax", async ({ loginpage, inventory, cart, checkout }) => {

    await inventory.addtoCart("Sauce Labs Backpack");
    await inventory.cartpageLink();
    await cart.clickCheckout();
    await checkout.customerDetail("John", "Doe", "12345");
    await checkout.continueButton();
    await checkout.readitemTotal();
})

test("TC_CHECKOUT_CANCEL_03 — Cancel on info step returns to cart", async ({ loginpage, inventory, cart, checkout }) => {
    await inventory.addtoCart("Sauce Labs Backpack");
    await inventory.cartpageLink();
    await cart.clickCheckout();
    await checkout.cancelButton();
    await cart.validatetitle();
})

test("TC_CHECKOUT_BACKHOME_04", async ({ loginpage, inventory, cart, checkout }) => {
    await inventory.addtoCart("Sauce Labs Backpack");
    await inventory.cartpageLink();
    await cart.clickCheckout();
    await checkout.customerDetail("John", "Doe", "12345");
    await checkout.continueButton();
    await checkout.fineshButton();
    await checkout.clickBackHome();
    await inventory.verifyINVtitle();
    await inventory.cartProductCount("0");
})


test("TC_CHECKOUT_CONFIRM_TEXT_05", async ({ loginpage, inventory, cart, checkout }) => {
    await inventory.addtoCart("Sauce Labs Backpack");
    await inventory.cartpageLink();
    await cart.clickCheckout();
    await checkout.customerDetail("John", "Doe", "12345");
    await checkout.continueButton();
    await checkout.fineshButton();
    await checkout.ConfirmText();

})

test("TC_CHECKOUT_RANDOM_06", async ({ loginpage, inventory, cart, checkout, page }) => {
    const user = RandomData.getUserData();
    console.log(user);
    await inventory.addtoCart("Sauce Labs Backpack");
    await inventory.cartpageLink();
    await cart.clickCheckout();
    await checkout.customerDetail(user.name, user.lastname, user.zipcode);
    await checkout.continueButton();
    await checkout.fineshButton();
    await checkout.verifyCheckoutHeader();



})



