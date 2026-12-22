import { test as base, expect } from "@playwright/test";
import { BasePage } from "./Basepage";
import { MESSAGES } from "../../utils/constant";
import { parsePrice } from "../../utils/stringUtils";

class Cart extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.title = page.locator('.title');
    this.cartItem = page.locator(".cart_item");
    this.inventoryItems = page.locator(".inventory_item");
    this.cartItemName = page.locator(".inventory_item_name");
    this.invItemPrice = page.locator(".inventory_item_price");
    this.checkout = page.locator("#checkout");
    this.continueShop = page.locator("#continue-shopping");
    this.cartlist = page.locator('.cart_list');
    this.cartqty = page.locator('.cart_quantity')
  }

  async verifyCartDetails(expectedCount, expectedItemName, expectedPrice) {
    await expect(this.cartItem).toHaveCount(expectedCount);
    await expect(this.cartItemName).toContainText(expectedItemName);
    await expect(this.invItemPrice).toHaveText(String(expectedPrice));
  }
  async clickCheckout() {
    await this.click(this.checkout);
  }

  async ContinueShopping() {
    await this.click(this.continueShop);
  }

  async removeClick(productname) {
    const product = productname.toLowerCase().replaceAll(" ", "-");
    const remove = await this.page.locator(`#remove-${product}`);
    await remove.click();
  }


  async verifycartlist(expectedproname = [], expectedcount = []) {
    await expect(this.cartlist).toBeVisible();
    await expect(this.cartItem).toHaveCount(expectedproname.length)
    for (let i = 0; i < expectedproname.length; i++) {

      const proname = this.cartItemName.nth(i);
      await expect(proname).toHaveText(expectedproname[i]);
      console.log("Expected product names are:", expectedproname[i]);

      const count = this.cartItem.nth(i).locator('.cart_quantity');
      await expect(count).toHaveCount(expectedcount[i]);
      console.log("Cart List product count is:", expectedcount[i]);
    }
  }

  async validatetitle() {
    await expect(this.title).toHaveText(MESSAGES.YOUR_CART);
  }

  async getproductprices() {
    const pricestring = await this.page.locator('.inventory_item_price').allTextContents();
    return pricestring.map((p) => parsePrice(p));


  }
  /*- allTextContents() gets the text of all matching elements.
- map() loops through each price.
- parsePrice() converts price text into a number.
-innerText()   Gets visible text from one element
*/

  async getProductPrice(productName) {
    const items = this.page.locator('.inventory_item').filter({ hasText: productName });
    const priceText = await items.locator(".inventory_item_price").innerText();
    return parsePrice(priceText);
  }
}

export { Cart };
