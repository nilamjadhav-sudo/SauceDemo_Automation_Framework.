import { test, expect } from "../Fixture/loginFixture.js";
import { Inventory } from "../Pages/SauceDemopages/InventoryPage.js";
import { Cart } from "../Pages/SauceDemopages/CartPage.js";
import { Checkout } from "../Pages/SauceDemopages/CheckoutPage.js";
import { MESSAGES, ROUTES } from "../utils/constant.js";
import { equal } from "node:assert";



test("TC_CART_01 — Cart badge reflects number of added items @smoke", async ({ loginpage }) => {

    const inventory = new Inventory(loginpage);
    await inventory.addmultipleproducttocart(["Sauce Labs Backpack", "Sauce Labs Bike Light"]);
    await inventory.cartProductCount('2');
    await inventory.waitforpage();
})

test("TC_CART_02 — Added items appear in the cart", async ({ loginpage }) => {
    const inventory = new Inventory(loginpage);
    const cart = new Cart(loginpage);
    await inventory.addmultipleproducttocart(["Sauce Labs Backpack", "Sauce Labs Bike Light"]);
    await inventory.cartpageLink();
    await cart.verifycartlist(["Sauce Labs Backpack", "Sauce Labs Bike Light"], [1, 1]);



})

test("TC_CART_03 — Cart page title is correct", async ({ loginpage }) => {

    const inventory = new Inventory(loginpage);
    const cart = new Cart(loginpage);
    await inventory.addmultipleproducttocart(["Sauce Labs Backpack", "Sauce Labs Bike Light"]);
    await inventory.cartpageLink();
    await cart.validatetitle();
    console.log("Title validate successfully");

})

test("TC_CART_04 — Remove item from the cart page ", async ({ loginpage }) => {
    const inventory = new Inventory(loginpage);
    const cart = new Cart(loginpage);
    await inventory.addtoCart("Sauce Labs Backpack");
    await inventory.cartpageLink();
    await cart.removeClick("Sauce Labs Backpack");
    await inventory.cartProductCount("0");

})

test("TC_CART_05 — Product price is correct in cart", async ({ loginpage }) => {

    const inventory = new Inventory(loginpage);
    const cart = new Cart(loginpage);
    await inventory.addtoCart("Sauce Labs Backpack");
    const price = await cart.getProductPrice("Sauce Labs Backpack");
    await inventory.cartpageLink();
    expect(price).toEqual(29.99);
    console.log(price);

})

test("TC_CART_06 — Continue shopping returns to inventory", async ({ loginpage, page }) => {
    const inventory = new Inventory(loginpage);
    const cart = new Cart(loginpage);
    await inventory.addtoCart("Sauce Labs Backpack");
    await inventory.cartpageLink();
    await cart.ContinueShopping();
    await expect(page).toHaveURL(ROUTES.INVENTORY)
})

test("TC_CART_07 — Items persist after continue shopping", async ({ loginpage }) => {
    const inventory = new Inventory(loginpage);
    const cart = new Cart(loginpage);
    await inventory.addtoCart("Sauce Labs Backpack");
    await inventory.cartpageLink();
    await cart.ContinueShopping();
    await inventory.cartProductCount();
    console.log("Count validate successfully");


})

test("TC_CART_08 — Checkout button navigates to checkout step one", async ({ loginpage }) => {
    const inventory = new Inventory(loginpage);
    const cart = new Cart(loginpage);
    const chkout = new Checkout(loginpage);
    await inventory.addtoCart("Sauce Labs Backpack");
    await inventory.cartpageLink();
    await cart.clickCheckout();
    await chkout.validatetitle();



})

