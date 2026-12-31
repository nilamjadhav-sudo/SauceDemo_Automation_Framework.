import { Login } from "../Pages/SauceDemopages/LoginPage";
import { Inventory } from "../Pages/SauceDemopages/InventoryPage";
import { Cart } from "../Pages/SauceDemopages/CartPage";
import { Checkout } from "../Pages/SauceDemopages/CheckoutPage";
import { test, expect } from "../Fixture/loginFixture.js";
import { OPTIONS, MESSAGES } from "../utils/constant.js";

test("TC_E2E_01 — Full purchase journey, login to confirmation @smoke @e2e", async ({ loginpage, inventory, cart, checkout }) => {

    await inventory.selectsorting(OPTIONS.LOWTOHIGH);
    await inventory.addmultipleproducttocart(["Sauce Labs Backpack", "Sauce Labs Bike Light"]);
    await inventory.cartProductCount("2");
    await inventory.cartpageLink();
    await cart.validatetitle();
    await cart.clickCheckout();
    await checkout.customerDetail("John", "Doe", "12345");
    await inventory.waitforpage();
    await checkout.continueButton();
    await checkout.readitemTotal();
    await checkout.fineshButton();
    await checkout.verifycheckoutComplete();
    await checkout.verifyCheckoutHeader();
    await checkout.clickBackHome();
    await inventory.cartProductCount("0");

})

test("TC_E2E_02 — Remove an item mid-journey and check out the rest", async ({ loginpage, inventory, cart, checkout }) => {
    await inventory.addmultipleproducttocart(["Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Onesie"]);
    await inventory.cartProductCount("3");
    await inventory.cartpageLink();
    await cart.removeClick("Sauce Labs Onesie");
    await inventory.cartProductCount("2");
    await cart.clickCheckout();
    await checkout.customerDetail("John", "Doe", "12345");
    await checkout.continueButton();
    await checkout.readitemTotal();
    await checkout.fineshButton();
    await checkout.verifycheckoutComplete();

})

test("TC_E2E_03 — Reset app state mid-journey, then complete a fresh purchase", async ({ loginpage, inventory, cart, checkout }) => {
    await inventory.addmultipleproducttocart(["Sauce Labs Backpack", "Sauce Labs Bike Light"]);
    await inventory.cartProductCount("2");
    await inventory.reset();
    await inventory.cartProductCount("0");
    await inventory.addtoCart("Sauce Labs Fleece Jacket");
    await inventory.cartProductCount("1");
    await inventory.cartpageLink();
    await cart.clickCheckout();
    await checkout.customerDetail("John", "Doe", "12345");
    await checkout.continueButton();
    await checkout.fineshButton();
})


const product = ["Sauce Labs Fleece Jacket", "Sauce Labs Bike Light"];

for (let i = 0; i < product.length; i++) {
    test(`TC_E2E_${i + 1} — Two separate purchases in a single session`, async ({ loginpage, inventory, cart, checkout }) => {
        await inventory.addtoCart(product[i]);
        await inventory.cartProductCount("1");
        await inventory.cartpageLink();
        await cart.validatetitle();
        await cart.clickCheckout();
        await checkout.customerDetail("John", "Doe", "12345");
        await inventory.waitforpage();
        await checkout.continueButton();
        await checkout.readitemTotal();
        await checkout.fineshButton();
        await checkout.verifycheckoutComplete();
        await checkout.verifyCheckoutHeader();
        await checkout.clickBackHome();
        await inventory.cartProductCount("0");
        console.log(`${product[i]} Purchase order created`);

    })



}

