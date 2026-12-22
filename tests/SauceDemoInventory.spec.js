import { Login } from "../Pages/SauceDemopages/LoginPage.js";
import { OPTIONS, ROUTES } from "../utils/constant.js";
import { BasePage } from "../Pages/SauceDemopages/Basepage.js";
import { test, expect } from "../Fixture/loginFixture.js";
import { Inventory } from "../Pages/SauceDemopages/InventoryPage.js";
import { readJson } from "../utils/dataReader.js";




test("TC_INV_01- Verify product count on inventory page @smoke", async ({ loginpage }) => {

  const inventory = new Inventory(loginpage);
  const count = await inventory.verifyinventoryproductcount(6);
  console.log("Inventory product count:", count);


})



test("TC_INV_02 — Verify Every product has a name, price and image", async ({ loginpage }) => {
  const inventory = new Inventory(loginpage);
  await inventory.verifyprodudedetails();

})

test("TC_INV_03 — All expected product names are present Steps", async ({ loginpage }) => {

  const inventory = new Inventory(loginpage);
  const productdata = readJson("productname.json");
  await inventory.readproductnameandverifyname(productdata.products);
})

test("TC_INV_04 — Sort by Name (A → Z) @smoke", async ({ loginpage }) => {
  const inventory = new Inventory(loginpage);
  await inventory.selectsorting(OPTIONS.ATOZ);
  await inventory.verifysorting(OPTIONS.ATOZ);
  const names = await inventory.sortedproduct();
  console.log("Sorted product name:", names);


})

test("TC_INV_05 — Sort by Name (Z → A) ", async ({ loginpage }) => {
  const inventory = new Inventory(loginpage);
  await inventory.selectsorting(OPTIONS.ZTOA);
  await inventory.verifysorting(OPTIONS.ZTOA);
  const names = await inventory.sortedproduct();
  console.log("Sorted product name:", names);
})

test("TC_INV_06 — Sort by Price (low → high)", async ({ loginpage }) => {
  const inventory = new Inventory(loginpage);
  await inventory.selectsorting(OPTIONS.LOWTOHIGH);
  await inventory.verifysorting(OPTIONS.LOWTOHIGH);
  const price = await inventory.sortedproductprice();
  console.log("Sorted product price:", price);

})

test("TC_INV_07 — Sort by Price (high → low)", async ({ loginpage }) => {
  const inventory = new Inventory(loginpage);
  await inventory.selectsorting(OPTIONS.HIGHTOLOW);
  await inventory.verifysorting(OPTIONS.HIGHTOLOW);
  const price = await inventory.sortedproductprice();
  console.log("Sorted product price:", price);

})


test("TC_INV_08 — Add single product updates cart badge @smoke", async ({ loginpage }) => {

  const inventory = new Inventory(loginpage);
  await inventory.addtoCart("Sauce Labs Backpack");
  await inventory.cartProductCount("1");

})


test("TC_INV_09 — Add multiple products updates cart badge", async ({ loginpage }) => {
  const inventory = new Inventory(loginpage);
  await inventory.addmultipleproducttocart(["Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Bolt T-Shirt"]);
  await inventory.cartProductCount("3");
  await inventory.waitforpage();


});

test("TC_INV_10 — Remove product from inventory decreases badge", async ({ loginpage }) => {
  const inventory = new Inventory(loginpage);
  await inventory.addtoCart("Sauce Labs Backpack");
  await inventory.cartProductCount("1");
  console.log("Product added succesufully and validate cart count");

  await inventory.removeproduct("Sauce Labs Backpack");
  await inventory.waitforpage();
  await inventory.cartProductCount("0");
  console.log("Product remove succesufully and validate cart count");

})


test("TC_INV_11 — Open product details page Steps: Click a product name", async ({ loginpage }) => {
  const inventory = new Inventory(loginpage);
  await inventory.clickproductname("Sauce Labs Backpack");
  await inventory.waitforpage();


})

test.only("TC_INV_12 — Open product details page Steps: Click a product name", async ({ loginpage, inventory }) => {
  //const inventory = new Inventory(loginpage);
  await inventory.clickproductname("Sauce Labs Backpack");

  //await inventory.clickproductname("Sauce Labs Bike Light");
  await inventory.waitforpage();


})

