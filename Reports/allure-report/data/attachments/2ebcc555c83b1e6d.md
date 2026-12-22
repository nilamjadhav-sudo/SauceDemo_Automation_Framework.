# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cartpage.spec.js >> TC_CART_05 — Product price is correct in cart
- Location: tests\cartpage.spec.js:49:6

# Error details

```
TimeoutError: locator.innerText: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' }).locator('.inventory_item_price')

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
        - button "Cart, 1 items" [ref=e13]:
          - generic [ref=e14]: "1"
      - generic [ref=e15]: Your Cart
    - main [ref=e17]:
      - generic [ref=e18]:
        - generic [ref=e19]:
          - generic [ref=e20]: QTY
          - generic [ref=e21]: Description
          - generic [ref=e22]:
            - generic [ref=e23]: "1"
            - generic [ref=e24]:
              - button "View details for Sauce Labs Backpack" [ref=e25] [cursor=pointer]:
                - generic [ref=e26]: Sauce Labs Backpack
              - generic [ref=e27]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
              - generic [ref=e28]:
                - generic [ref=e29]: $29.99
                - button "Remove" [ref=e30] [cursor=pointer]
        - generic [ref=e31]:
          - button "Continue Shopping" [ref=e32] [cursor=pointer]
          - button "Checkout" [ref=e33] [cursor=pointer]
  - contentinfo [ref=e34]:
    - list [ref=e35]:
      - listitem [ref=e36]:
        - link "X" [ref=e37] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e38]:
        - link "Facebook" [ref=e39] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e40]:
        - link "LinkedIn" [ref=e41] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e42]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { test as base, expect } from "@playwright/test";
  2  | import { BasePage } from "./Basepage";
  3  | import { MESSAGES } from "../../utils/constant";
  4  | import { parsePrice } from "../../utils/stringUtils";
  5  | 
  6  | class Cart extends BasePage {
  7  |   constructor(page) {
  8  |     super(page);
  9  |     this.page = page;
  10 |     this.title = page.locator('.title');
  11 |     this.cartItem = page.locator(".cart_item");
  12 |     this.inventoryItems = page.locator(".inventory_item");
  13 |     this.cartItemName = page.locator(".inventory_item_name");
  14 |     this.invItemPrice = page.locator(".inventory_item_price");
  15 |     this.checkout = page.locator("#checkout");
  16 |     this.continueShopping = page.locator("#continue-shopping");
  17 |     this.cartlist = page.locator('.cart_list');
  18 |     this.cartqty = page.locator('.cart_quantity')
  19 |   }
  20 | 
  21 |   async verifyCartDetails(expectedCount, expectedItemName, expectedPrice) {
  22 |     await expect(this.cartItem).toHaveCount(expectedCount);
  23 |     await expect(this.cartItemName).toContainText(expectedItemName);
  24 |     await expect(this.invItemPrice).toHaveText(String(expectedPrice));
  25 |   }
  26 |   async clickCheckout() {
  27 |     await this.click(this.checkout);
  28 |   }
  29 | 
  30 |   async ContinueShopping() {
  31 |     await this.click(this.ContinueShopping);
  32 |   }
  33 | 
  34 |   async removeClick(productname) {
  35 |     const product = productname.toLowerCase().replaceAll(" ", "-");
  36 |     const remove = await this.page.locator(`#remove-${product}`);
  37 |     await remove.click();
  38 |   }
  39 | 
  40 | 
  41 |   async verifycartlist(expectedproname = [], expectedcount = []) {
  42 |     await expect(this.cartlist).toBeVisible();
  43 |     await expect(this.cartItem).toHaveCount(expectedproname.length)
  44 |     for (let i = 0; i < expectedproname.length; i++) {
  45 | 
  46 |       const proname = this.cartItemName.nth(i);
  47 |       await expect(proname).toHaveText(expectedproname[i]);
  48 |       console.log("Expected product names are:", expectedproname[i]);
  49 | 
  50 |       const count = this.cartItem.nth(i).locator('.cart_quantity');
  51 |       await expect(count).toHaveCount(expectedcount[i]);
  52 |       console.log("Cart List product count is:", expectedcount[i]);
  53 |     }
  54 |   }
  55 | 
  56 |   async validatetitle() {
  57 |     await expect(this.title).toHaveText(MESSAGES.YOUR_CART);
  58 |   }
  59 | 
  60 |   async getproductprices() {
  61 |     const pricestring = await this.invItemPrice.allTextContents();
  62 |     return pricestring.map((p) => parsePrice(p));
  63 | 
  64 | 
  65 |   }
  66 | 
  67 |   async getProductPrice(productName) {
  68 |     const items = this.page.locator('.inventory_item').filter({ hasText: productName });
> 69 |     const priceText = await items.locator(".inventory_item_price").innerText();
     |                                                                    ^ TimeoutError: locator.innerText: Timeout 5000ms exceeded.
  70 |     return parsePrice(priceText);
  71 |   }
  72 | }
  73 | 
  74 | export { Cart };
  75 | 
```