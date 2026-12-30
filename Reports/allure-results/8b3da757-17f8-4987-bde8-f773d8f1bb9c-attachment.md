# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkouttest.spec.js >> TC_CHECKOUT_SUMMARY_02 — Order summary total = subtotal + tax
- Location: tests\checkouttest.spec.js:19:6

# Error details

```
TypeError: expect(received).toBeCloseTo(expected, precision)

Matcher error: received value must be a number

Received has type:  object
Received has value: {"_apiName": "Locator", "_frame": {"_guid": "frame@279965e67c352215d8fce47ca4c56fc6", "_type": "Frame"}, "_selector": "//div[@data-test=\"total-label\"]", Symbol(nodejs.util.inspect.custom): [Function anonymous]}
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
      - generic [ref=e15]: "Checkout: Overview"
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
              - generic [ref=e28]: $29.99
        - generic [ref=e30]:
          - generic [ref=e31]: "Payment Information:"
          - generic [ref=e32]: "SauceCard #31337"
          - generic [ref=e33]: "Shipping Information:"
          - generic [ref=e34]: Free Pony Express Delivery!
          - generic [ref=e35]: Price Total
          - generic [ref=e36]: "Item total: $29.99"
          - generic [ref=e37]: "Tax: $2.40"
          - generic [ref=e38]: "Total: $32.39"
          - generic [ref=e39]:
            - button "Cancel" [ref=e40] [cursor=pointer]
            - button "Finish" [ref=e41] [cursor=pointer]
  - contentinfo [ref=e42]:
    - list [ref=e43]:
      - listitem [ref=e44]:
        - link "X" [ref=e45] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e46]:
        - link "Facebook" [ref=e47] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e48]:
        - link "LinkedIn" [ref=e49] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e50]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { BasePage } from "./Basepage";
  2  | import { MESSAGES } from "../../utils/constant";
  3  | import { expect } from "@playwright/test";
  4  | import { equal } from "node:assert";
  5  | class Checkout extends BasePage {
  6  |   constructor(page) {
  7  |     super(page);
  8  |     this.page = page;
  9  |     this.title = page.locator('.title');
  10 |     this.firstName = page.locator("#first-name");
  11 |     this.lastName = page.locator("#last-name");
  12 |     this.zip = page.locator("#postal-code");
  13 |     this.cancel = page.locator("#cancel");
  14 |     this.continue = page.locator("#continue");
  15 | 
  16 |     this.totalPrice = page.locator('//div[@data-test="subtotal-label"]');
  17 |     this.tax = page.locator('//div[@data-test="tax-label"]');
  18 |     this.total = page.locator('//div[@data-test="total-label"]');
  19 |     this.finesh = page.locator("#finish");
  20 | 
  21 |     this.backHome = page.locator("#back-to-products");
  22 |   }
  23 | 
  24 |   async customerDetail(firstname, lastname, pin) {
  25 |     await this.fill(this.firstName, firstname);
  26 |     await this.fill(this.lastName, lastname);
  27 |     await this.fill(this.zip, pin);
  28 |   }
  29 | 
  30 |   async cancelButton() {
  31 |     await expect(this.cancel).toBeVisible();
  32 |     await this.click(this.cancel);
  33 |   }
  34 | 
  35 |   async continueButton() {
  36 |     await expect(this.continue).toBeVisible();
  37 |     await this.click(this.continue);
  38 |   }
  39 | 
  40 |   async fineshButton() {
  41 |     await expect(this.finesh).toBeVisible();
  42 |     await this.click(this.finesh);
  43 |   }
  44 | 
  45 |   async validatetitle() {
  46 |     await expect(this.title).toHaveText(MESSAGES.CHECKOUT_INFO);
  47 |   }
  48 | 
  49 |   async verifycheckouttitle() {
  50 |     await expect(this.title).toHaveText(MESSAGES.CHECKOUT_OVERVIEW);
  51 |   }
  52 | 
  53 |   async readitemTotal() {
  54 |     console.log("Item Total is", this.totalPrice);
  55 |     console.log("Item Tax ia:", this.tax);
  56 |     console.log("Total:", this.total);
  57 |     const TAX = await this.page.locator('//div[@data-test="tax-label"]').innerText();
  58 |     const price = await this.page.locator('//div[@data-test="subtotal-label"]').innerText();
  59 | 
  60 |     const tax = Number(TAX.replace("tax:$", ""));
  61 |     const pricetotal = Number(price.replace("pricetotal: $", ""));
  62 |     const expectedsubtotal = tax + pricetotal;
  63 | 
> 64 |     expect(this.total).toBeCloseTo(expectedsubtotal, 2);
     |                        ^ TypeError: expect(received).toBeCloseTo(expected, precision)
  65 |     console.log("Expected Subtotal:", expectedsubtotal);
  66 |   }
  67 | 
  68 | }
  69 | 
  70 | 
  71 | export { Checkout };
  72 | 
```