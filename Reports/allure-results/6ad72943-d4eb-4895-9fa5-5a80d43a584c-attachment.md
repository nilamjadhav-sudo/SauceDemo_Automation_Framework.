# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SauceDemoInventory.spec.js >> TC_INV_03 — All expected product names are present Steps
- Location: tests\SauceDemoInventory.spec.js:37:6

# Error details

```
TypeError: Cannot read properties of undefined (reading '0')
```

# Test source

```ts
  1  | import { test as base, expect } from "@playwright/test";
  2  | import { BasePage } from "./Basepage";
  3  | import { slugify } from "../../utils/stringUtils.js";
  4  | 
  5  | 
  6  | class Inventory extends BasePage {
  7  |   constructor(page) {
  8  |     super(page);
  9  |     this.page = page;
  10 |     this.inventoryItems = page.locator(".inventory_item");
  11 |     this.itemName = page.locator(".inventory_item_name ");
  12 |     this.itemPrice = page.locator(".inventory_item_price");
  13 |     this.itemImg = page.locator("//div[@class='inventory_item_img']//img");
  14 |     this.cartLink = page.locator(".shopping_cart_link");
  15 |     this.cartCount = page.locator(".shopping_cart_badge");
  16 |     this.menu = page.locator('//button[text()="Open Menu"]');
  17 |     this.logoutbutton = page.locator("#logout_sidebar_link");
  18 |     this.sortdropdown = page.locator('//select[@data-test="product-sort-container"]');
  19 | 
  20 | 
  21 |   }
  22 |   //Add signle product to cart
  23 |   async addtoCart(productName) {
  24 |     const proName = slugify(productName);
  25 |     const AddtoCart = this.page.locator(`#add-to-cart-${proName}`);
  26 |     await AddtoCart.click();
  27 |   }
  28 | 
  29 | 
  30 |   //add multiple product to cart
  31 |   async addmultipleproducttocart(productNames = []) {
  32 |     for (const name of productNames) {
  33 |       console.log("Adding product:", name);
  34 | 
  35 |       await this.addtoCart(name);
  36 |     }
  37 |   }
  38 | 
  39 |   async cartProductCount(expected) {
  40 |     await expect(this.cartCount).toHaveText(String(expected));
  41 |   }
  42 | 
  43 |   async cartpageLink() {
  44 |     await this.click(this.cartLink);
  45 |   }
  46 | 
  47 |   async waitforpage() {
  48 |     await this.timeout();
  49 |   }
  50 | 
  51 |   async logout() {
  52 |     await this.click(this.menu);
  53 |     await this.click(this.logoutbutton);
  54 | 
  55 |   }
  56 | 
  57 |   async verifyinventoryproductcount(expectedcount) {
  58 |     await expect(this.inventoryItems).toHaveCount(expectedcount);
  59 | 
  60 |   }
  61 | 
  62 |   async verifyprodudedetails() {
  63 |     const count = 6;
  64 |     await this.verifyinventoryproductcount(count);
  65 | 
  66 | 
  67 |     for (let i = 0; i < count; i++) {
  68 | 
  69 |       const product = this.inventoryItems.nth(i);
  70 |       await expect(product.locator('.inventory_item_name')).toBeVisible();
  71 |       await expect(product.locator('.inventory_item_price')).toBeVisible();
  72 |       await expect(product.locator("//div[@class='inventory_item_img']//img")).toBeVisible();
  73 | 
  74 |     }
  75 | 
  76 |     console.log("Product Detalis are verifyed");
  77 | 
  78 |   }
  79 | 
  80 |   async readproductnameandverifyname(expectedNames = []) {
  81 | 
  82 |     for (let i = 0; i < expectedNames.length; i++) {
  83 |       const product = await this.itemName.nth(i);
> 84 |       await expect(product).toHaveText(expectedNames.nth[i])
     |                                                         ^ TypeError: Cannot read properties of undefined (reading '0')
  85 |       console.log("Verifyed Product Names are:", expectedNames[i]);
  86 | 
  87 | 
  88 |     }
  89 |   }
  90 | }
  91 | 
  92 | export { Inventory };
  93 | 
```