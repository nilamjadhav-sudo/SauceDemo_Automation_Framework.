# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SauceDemoInventory.spec.js >> TC_INV_02 — Verify Every product has a name, price and image
- Location: tests\SauceDemoInventory.spec.js:27:6

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.inventory_item_name')
Expected: visible
Error: strict mode violation: locator('.inventory_item_name') resolved to 6 elements:
    1) <div class="inventory_item_name " data-test="inventory-item-name">Sauce Labs Backpack</div> aka locator('[data-test="item-4-title-link"]')
    2) <div class="inventory_item_name " data-test="inventory-item-name">Sauce Labs Bike Light</div> aka locator('[data-test="item-0-title-link"]')
    3) <div class="inventory_item_name " data-test="inventory-item-name">Sauce Labs Bolt T-Shirt</div> aka locator('[data-test="item-1-title-link"]')
    4) <div class="inventory_item_name " data-test="inventory-item-name">Sauce Labs Fleece Jacket</div> aka locator('[data-test="item-5-title-link"]')
    5) <div class="inventory_item_name " data-test="inventory-item-name">Sauce Labs Onesie</div> aka locator('[data-test="item-2-title-link"]')
    6) <div class="inventory_item_name " data-test="inventory-item-name">Test.allTheThings() T-Shirt (Red)</div> aka locator('[data-test="item-3-title-link"]')

Call log:
  - Expect "toBeVisible" locator('.inventory_item_name') with timeout 5000ms
  - waiting for locator('.inventory_item_name')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, empty" [ref=e13]
      - generic [ref=e14]:
        - generic [ref=e15]: Products
        - generic [ref=e17] [cursor=pointer]:
          - generic [ref=e18]: Name (A to Z)
          - combobox "Sort products" [ref=e19]:
            - option "Name (A to Z)" [selected]
            - option "Name (Z to A)"
            - option "Price (low to high)"
            - option "Price (high to low)"
    - main [ref=e20]:
      - generic [ref=e23]:
        - generic [ref=e24]:
          - button "View details for Sauce Labs Backpack" [ref=e26] [cursor=pointer]:
            - img "Sauce Labs Backpack" [ref=e27]
          - generic [ref=e28]:
            - generic [ref=e29]:
              - button "View details for Sauce Labs Backpack" [ref=e30] [cursor=pointer]:
                - generic [ref=e31]: Sauce Labs Backpack
              - generic [ref=e32]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
            - generic [ref=e33]:
              - generic [ref=e34]: $29.99
              - button "Add to cart" [ref=e35] [cursor=pointer]
        - generic [ref=e36]:
          - button "View details for Sauce Labs Bike Light" [ref=e38] [cursor=pointer]:
            - img "Sauce Labs Bike Light" [ref=e39]
          - generic [ref=e40]:
            - generic [ref=e41]:
              - button "View details for Sauce Labs Bike Light" [ref=e42] [cursor=pointer]:
                - generic [ref=e43]: Sauce Labs Bike Light
              - generic [ref=e44]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
            - generic [ref=e45]:
              - generic [ref=e46]: $9.99
              - button "Add to cart" [ref=e47] [cursor=pointer]
        - generic [ref=e48]:
          - button "View details for Sauce Labs Bolt T-Shirt" [ref=e50] [cursor=pointer]:
            - img "Sauce Labs Bolt T-Shirt" [ref=e51]
          - generic [ref=e52]:
            - generic [ref=e53]:
              - button "View details for Sauce Labs Bolt T-Shirt" [ref=e54] [cursor=pointer]:
                - generic [ref=e55]: Sauce Labs Bolt T-Shirt
              - generic [ref=e56]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
            - generic [ref=e57]:
              - generic [ref=e58]: $15.99
              - button "Add to cart" [ref=e59] [cursor=pointer]
        - generic [ref=e60]:
          - button "View details for Sauce Labs Fleece Jacket" [ref=e62] [cursor=pointer]:
            - img "Sauce Labs Fleece Jacket" [ref=e63]
          - generic [ref=e64]:
            - generic [ref=e65]:
              - button "View details for Sauce Labs Fleece Jacket" [ref=e66] [cursor=pointer]:
                - generic [ref=e67]: Sauce Labs Fleece Jacket
              - generic [ref=e68]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
            - generic [ref=e69]:
              - generic [ref=e70]: $49.99
              - button "Add to cart" [ref=e71] [cursor=pointer]
        - generic [ref=e72]:
          - button "View details for Sauce Labs Onesie" [ref=e74] [cursor=pointer]:
            - img "Sauce Labs Onesie" [ref=e75]
          - generic [ref=e76]:
            - generic [ref=e77]:
              - button "View details for Sauce Labs Onesie" [ref=e78] [cursor=pointer]:
                - generic [ref=e79]: Sauce Labs Onesie
              - generic [ref=e80]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
            - generic [ref=e81]:
              - generic [ref=e82]: $7.99
              - button "Add to cart" [ref=e83] [cursor=pointer]
        - generic [ref=e84]:
          - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e86] [cursor=pointer]:
            - img "Test.allTheThings() T-Shirt (Red)" [ref=e87]
          - generic [ref=e88]:
            - generic [ref=e89]:
              - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e90] [cursor=pointer]:
                - generic [ref=e91]: Test.allTheThings() T-Shirt (Red)
              - generic [ref=e92]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
            - generic [ref=e93]:
              - generic [ref=e94]: $15.99
              - button "Add to cart" [ref=e95] [cursor=pointer]
  - contentinfo [ref=e96]:
    - list [ref=e97]:
      - listitem [ref=e98]:
        - link "X" [ref=e99] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e100]:
        - link "Facebook" [ref=e101] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e102]:
        - link "LinkedIn" [ref=e103] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e104]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { test as base, expect } from "@playwright/test";
  2  | import { BasePage } from "./Basepage";
  3  | import { slugify } from "../../utils/stringUtils.js";
  4  | import { Logger } from "../../utils/logger.js";
  5  | class Inventory extends BasePage {
  6  |   constructor(page) {
  7  |     super(page);
  8  |     this.page = page;
  9  |     this.inventoryItems = page.locator(".inventory_item");
  10 |     this.itemName = page.locator(".inventory_item_name ");
  11 |     this.itemPrice = page.locator(".inventory_item_price");
  12 |     this.itemImg = page.locator("//div[@class='inventory_item_img']//img");
  13 |     this.cartLink = page.locator(".shopping_cart_link");
  14 |     this.cartCount = page.locator(".shopping_cart_badge");
  15 |     this.menu = page.locator('//button[text()="Open Menu"]');
  16 |     this.logoutbutton = page.locator("#logout_sidebar_link");
  17 |     this.sortdropdown = page.locator('//select[@data-test="product-sort-container"]');
  18 | 
  19 | 
  20 |   }
  21 |   //Add signle product to cart
  22 |   async addtoCart(productName) {
  23 |     const proName = slugify(productName);
  24 |     const AddtoCart = this.page.locator(`#add-to-cart-${proName}`);
  25 |     await AddtoCart.click();
  26 |   }
  27 | 
  28 | 
  29 |   //add multiple product to cart
  30 |   async addmultipleproducttocart(productNames = []) {
  31 |     for (const name of productNames) {
  32 |       console.log("Adding product:", name);
  33 | 
  34 |       await this.addtoCart(name);
  35 |     }
  36 |   }
  37 | 
  38 |   async cartProductCount(expected) {
  39 |     await expect(this.cartCount).toHaveText(String(expected));
  40 |   }
  41 | 
  42 |   async cartpageLink() {
  43 |     await this.click(this.cartLink);
  44 |   }
  45 | 
  46 |   async waitforpage() {
  47 |     await this.timeout();
  48 |   }
  49 | 
  50 |   async logout() {
  51 |     await this.click(this.menu);
  52 |     await this.click(this.logoutbutton);
  53 | 
  54 |   }
  55 | 
  56 |   async verifyinventoryproductcount(expectedcount) {
  57 |     await expect(this.inventoryItems).toHaveCount(expectedcount);
  58 | 
  59 |   }
  60 | 
  61 |   async verifyprodudedetails() {
  62 |     const count = 6;
  63 |     await this.verifyinventoryproductcount(count);
  64 | 
  65 | 
  66 |     for (let i = 0; i < count; i++) {
  67 | 
  68 | 
> 69 |       await expect(this.itemName).toBeVisible();
     |                                   ^ Error: expect(locator).toBeVisible() failed
  70 |       await expect(this.itemPrice).toBeVisible();
  71 |       await expect(this.itemImg).toBeVisible();
  72 | 
  73 |     }
  74 | 
  75 |     console.log("Product Detalis are verifyed");
  76 | 
  77 |   }
  78 | }
  79 | 
  80 | export { Inventory };
  81 | 
```