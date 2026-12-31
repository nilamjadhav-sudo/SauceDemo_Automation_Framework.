# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cartpage.spec.js >> TC_CART_03 — Cart page title is correct
- Location: tests\cartpage.spec.js:27:6

# Error details

```
Error: toHaveTitle can be only used with Page object, was called with _Locator locator('.title')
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
        - button "Cart, 2 items" [ref=e13]:
          - generic [ref=e14]: "2"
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
            - generic [ref=e32]: "1"
            - generic [ref=e33]:
              - button "View details for Sauce Labs Bike Light" [ref=e34] [cursor=pointer]:
                - generic [ref=e35]: Sauce Labs Bike Light
              - generic [ref=e36]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
              - generic [ref=e37]:
                - generic [ref=e38]: $9.99
                - button "Remove" [ref=e39] [cursor=pointer]
        - generic [ref=e40]:
          - button "Continue Shopping" [ref=e41] [cursor=pointer]
          - button "Checkout" [ref=e42] [cursor=pointer]
  - contentinfo [ref=e43]:
    - list [ref=e44]:
      - listitem [ref=e45]:
        - link "X" [ref=e46] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e47]:
        - link "Facebook" [ref=e48] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e49]:
        - link "LinkedIn" [ref=e50] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e51]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { test as base, expect } from "@playwright/test";
  2  | import { BasePage } from "./Basepage";
  3  | import { MESSAGES } from "../../utils/constant";
  4  | 
  5  | class Cart extends BasePage {
  6  |   constructor(page) {
  7  |     super(page);
  8  |     this.page = page;
  9  |     this.title = page.locator('.title');
  10 |     this.cartItem = page.locator(".cart_item");
  11 |     this.cartItemName = page.locator(".inventory_item_name");
  12 |     this.invItemPrice = page.locator(".inventory_item_price");
  13 |     this.checkout = page.locator("#checkout");
  14 |     this.continueShopping = page.locator("#continue-shopping");
  15 |     this.cartlist = page.locator('.cart_list');
  16 |     this.cartqty = page.locator('.cart_quantity')
  17 |   }
  18 | 
  19 |   async verifyCartDetails(expectedCount, expectedItemName, expectedPrice) {
  20 |     await expect(this.cartItem).toHaveCount(expectedCount);
  21 |     await expect(this.cartItemName).toContainText(expectedItemName);
  22 |     await expect(this.invItemPrice).toHaveText(String(expectedPrice));
  23 |   }
  24 |   async clickCheckout() {
  25 |     await this.click(this.checkout);
  26 |   }
  27 | 
  28 |   async ContinueShopping() {
  29 |     await this.click(this.ContinueShopping);
  30 |   }
  31 | 
  32 |   async removeClick(productname) {
  33 |     const product = productname.LowerCase().replaceAll(" ", "_");
  34 |     const remove = await this.page.locator(`#remove-${product}`);
  35 |     await remove.click();
  36 |   }
  37 | 
  38 | 
  39 |   async verifycartlist(expectedproname = [], expectedcount = []) {
  40 |     await expect(this.cartlist).toBeVisible();
  41 |     await expect(this.cartItem).toHaveCount(expectedproname.length)
  42 |     for (let i = 0; i < expectedproname.length; i++) {
  43 | 
  44 |       const proname = this.cartItemName.nth(i);
  45 |       await expect(proname).toHaveText(expectedproname[i]);
  46 |       console.log("Expected product names are:", expectedproname[i]);
  47 | 
  48 |       const count = this.cartItem.nth(i).locator('.cart_quantity');
  49 |       await expect(count).toHaveCount(expectedcount[i]);
  50 |       console.log("Cart List product count is:", expectedcount[i]);
  51 |     }
  52 |   }
  53 |   async validatetitle() {
> 54 |     await expect(this.title).toHaveTitle(MESSAGES.YOUR_CART);
     |                              ^ Error: toHaveTitle can be only used with Page object, was called with _Locator locator('.title')
  55 | 
  56 |   }
  57 | }
  58 | 
  59 | export { Cart };
  60 | 
```