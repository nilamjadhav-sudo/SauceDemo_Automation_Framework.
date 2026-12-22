# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SauceDemoInventory.spec.js >> TC_INV_03 — All expected product names are present Steps
- Location: tests\SauceDemoInventory.spec.js:36:6

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.inventory_item_name').first().locator('.inventory_item_name')
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.inventory_item_name').first().locator('.inventory_item_name') with timeout 5000ms
  - waiting for locator('.inventory_item_name').first().locator('.inventory_item_name')
  - Test ended.

```

```yaml
- banner:
  - button "Open Menu"
  - img "Open Menu"
  - text: Swag Labs
  - button "Cart, empty"
  - text: Products Name (A to Z)
  - combobox "Sort products":
    - option "Name (A to Z)" [selected]
    - option "Name (Z to A)"
    - option "Price (low to high)"
    - option "Price (high to low)"
- main:
  - button "View details for Sauce Labs Backpack":
    - img "Sauce Labs Backpack"
  - button "View details for Sauce Labs Backpack": Sauce Labs Backpack
  - text: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection. $29.99
  - button "Add to cart"
  - button "View details for Sauce Labs Bike Light":
    - img "Sauce Labs Bike Light"
  - button "View details for Sauce Labs Bike Light": Sauce Labs Bike Light
  - text: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included. $9.99
  - button "Add to cart"
  - button "View details for Sauce Labs Bolt T-Shirt":
    - img "Sauce Labs Bolt T-Shirt"
  - button "View details for Sauce Labs Bolt T-Shirt": Sauce Labs Bolt T-Shirt
  - text: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt. $15.99
  - button "Add to cart"
  - button "View details for Sauce Labs Fleece Jacket":
    - img "Sauce Labs Fleece Jacket"
  - button "View details for Sauce Labs Fleece Jacket": Sauce Labs Fleece Jacket
  - text: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office. $49.99
  - button "Add to cart"
  - button "View details for Sauce Labs Onesie":
    - img "Sauce Labs Onesie"
  - button "View details for Sauce Labs Onesie": Sauce Labs Onesie
  - text: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel. $7.99
  - button "Add to cart"
  - button "View details for Test.allTheThings() T-Shirt (Red)":
    - img "Test.allTheThings() T-Shirt (Red)"
  - button "View details for Test.allTheThings() T-Shirt (Red)": Test.allTheThings() T-Shirt (Red)
  - text: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton. $15.99
  - button "Add to cart"
- contentinfo:
  - list:
    - listitem:
      - link "X":
        - /url: https://x.com/saucelabs
    - listitem:
      - link "Facebook":
        - /url: https://www.facebook.com/saucelabs
    - listitem:
      - link "LinkedIn":
        - /url: https://www.linkedin.com/company/sauce-labs/
  - text: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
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
  80 |   async readproductnameandverifyname() {
  81 | 
  82 |     const count = 6;
  83 |     for (let i = 0; i < count; i++) {
  84 |       const product = await this.itemName.nth(i);
> 85 |       await expect(product.locator('.inventory_item_name')).toBeVisible();
     |                                                             ^ Error: expect(locator).toBeVisible() failed
  86 |       await expect(product.locator('.inventory_item_name')).toHaveText(slugify);
  87 | 
  88 | 
  89 |     }
  90 |   }
  91 | }
  92 | 
  93 | export { Inventory };
  94 | 
```