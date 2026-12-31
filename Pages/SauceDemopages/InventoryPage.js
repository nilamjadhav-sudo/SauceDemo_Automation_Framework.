import { test as base, expect } from "@playwright/test";
import { BasePage } from "./Basepage";
import { slugify } from "../../utils/stringUtils.js";
import { OPTIONS, MESSAGES } from "../../utils/constant.js";



class Inventory extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.inventorytitle = page.locator('.title');
    this.inventoryItems = page.locator(".inventory_item");
    this.itemName = page.locator(".inventory_item_name ");
    this.itemPrice = page.locator(".inventory_item_price");
    this.itemImg = page.locator("//div[@class='inventory_item_img']//img");
    this.cartLink = page.locator(".shopping_cart_link");
    this.cartCount = page.locator(".shopping_cart_badge");
    this.menu = page.locator('//button[text()="Open Menu"]');
    this.logoutbutton = page.locator("#logout_sidebar_link");
    this.sortdropdown = page.locator('//select[@data-test="product-sort-container"]');
    this.resetApp = page.locator("#reset_sidebar_link");


    this.socialX = page.locator('.social_x');
    this.facebook = page.locator('.social_facebook');
    this.linkedIN = page.locator('.social_linkedin');



  }
  //Add signle product to cart
  async addtoCart(productName) {
    const proName = slugify(productName);
    const AddtoCart = this.page.locator(`#add-to-cart-${proName}`);
    await AddtoCart.click();
  }


  //add multiple product to cart
  async addmultipleproducttocart(productNames = []) {
    for (const name of productNames) {
      console.log("Adding product:", name);

      await this.addtoCart(name);
    }
  }

  async cartProductCount(expected) {

    if (!this.cartCount) {
      await expect(this.cartCount).toHaveText(String(expected));
    }

    return 0;

  }

  async verifyINVtitle() {
    await expect(this.inventorytitle).toHaveText(MESSAGES.PRODUCTS)
  }

  async cartpageLink() {
    await this.click(this.cartLink);
  }

  async waitforpage() {
    await this.timeout();
  }

  async logout() {
    await this.click(this.menu);
    await this.click(this.logoutbutton);

  }

  async reset() {
    await this.click(this.menu);
    await this.click(this.resetApp);
  }

  async verifyinventoryproductcount(expectedcount) {
    await expect(this.inventoryItems).toHaveCount(expectedcount);

  }

  async verifyprodudedetails() {
    const count = 6;
    await this.verifyinventoryproductcount(count);


    for (let i = 0; i < count; i++) {

      const product = this.inventoryItems.nth(i);
      await expect(product.locator('.inventory_item_name')).toBeVisible();
      await expect(product.locator('.inventory_item_price')).toBeVisible();
      await expect(product.locator("//div[@class='inventory_item_img']//img")).toBeVisible();

    }

    console.log("Product Detalis are verifyed");

  }

  async readproductnameandverifyname(expectedNames = []) {

    for (let i = 0; i < expectedNames.length; i++) {
      const product = await this.itemName.nth(i);
      await expect(product).toHaveText(expectedNames[i])

      console.log("Verifyed Product Names are:", expectedNames[i]);


    }
  }
  async selectsorting(sortoption) {
    await this.sortdropdown.selectOption(sortoption);
  }


  async verifysorting(sortoption) {
    const productname = await this.itemName.allTextContents();
    const prices = await this.itemPrice.allTextContents();
    const actualprice = prices.map(price => parseFloat(price.replace('$', "")));
    let expectedprice;

    let sortname;
    if (sortoption === OPTIONS.ATOZ) {
      sortname = [...productname].sort((a, b) => a.localeCompare(b));
      expect(productname).toEqual(sortname);
    }
    else if (sortoption === OPTIONS.ZTOA) {
      sortname = [...productname].sort((a, b) => b.localeCompare(a));
      expect(productname).toEqual(sortname);
    }
    else if (sortoption === OPTIONS.LOWTOHIGH) {
      expectedprice = [...actualprice].sort((a, b) => a - b);
      expect(actualprice).toEqual(expectedprice);
    }
    else if (sortoption === OPTIONS.HIGHTOLOW) {
      expectedprice = [...actualprice].sort((a, b) => b - a);
      expect(actualprice).toEqual(expectedprice);
    }


  }


  async sortedproduct() {
    const sortproductname = await this.itemName.allTextContents();
    return sortproductname;

  }
  async sortedproductprice() {
    const prices = await this.itemPrice.allTextContents();
    return prices;
  }

  async removeproduct(productname) {
    const product = slugify(productname);
    const remove = await this.page.locator(`#remove-${product}`);
    await remove.click();
  }

  async clickproductname(productname) {

    const product = await (this.itemName).filter({ hasText: productname });
    await product.click();
    await this.waitforpage();
    await expect(this.page).toHaveURL(/inventory-item.html/);
    await expect(this.page.locator('.inventory_details_name')).toBeVisible();
    await expect(this.page.locator('.inventory_details_price')).toBeVisible();
    await expect(this.page.locator('//div[@data-test="inventory-item-desc"]')).toBeVisible();
    await expect(this.page.locator('#add-to-cart')).toBeVisible();

  }


  async HandleXwindow() {

    const [popup] = await Promise.all([
      this.page.waitForEvent("popup"),
      this.socialX.click()

    ]);

    console.log("Popup capture successfully");
    console.log("Total Windows are:", this.page.context().pages().length);
    await expect(popup).toHaveURL(/saucelabs/);

  }



  async HandleLNwindow() {
    const [popup] = await Promise.all([
      this.page.waitForEvent("popup"),
      this.linkedIN.click()
    ]);

    console.log("Popup caputre successfully");
    console.log("Total windows are:", this.page.context().pages().length);
    await expect(popup).toHaveURL(/linkedin/);
  }



  async HandleFacebookWindow() {
    const [popup] = await Promise.all([
      this.page.waitForEvent("popup"),
      this.facebook.click()
    ]);
    console.log("Popup capture successfully");
    console.log("Total Windows are:", this.page.context().pages().length);
    await expect(popup).toHaveURL(/facebook/);
    await expect(popup).toHaveTitle("Sauce Labs | Facebook");
  }


}
export { Inventory };
