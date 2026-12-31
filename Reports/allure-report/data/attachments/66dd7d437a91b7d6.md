# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkouttest.spec.js >> TC_CHECKOUT_CANCEL_03 — Cancel on info step returns to cart
- Location: tests\checkouttest.spec.js:29:6

# Error details

```
Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://www.saucedemo.com/
Call log:
  - navigating to "https://www.saucedemo.com/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "This site can’t be reached" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: www.saucedemo.com
      - text: ’s DNS address could not be found. Diagnosing the problem.
    - generic [ref=e10]:
      - paragraph
      - list [ref=e11]:
        - listitem [ref=e12]:
          - link "Try running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
          - text: .
    - generic [ref=e14]: DNS_PROBE_STARTED
  - button "Reload" [ref=e17] [cursor=pointer]
```

# Test source

```ts
  1  | import { BasePage } from "./Basepage";
  2  | import { MESSAGES } from "../../utils/constant";
  3  | import { expect } from "allure-playwright";
  4  | 
  5  | export class Login extends BasePage {
  6  |   constructor(page) {
  7  |     super(page);
  8  |     this.page = page;
  9  |     this.username = page.locator("#user-name");
  10 |     this.password = page.locator("#password");
  11 |     this.loginbutton = page.locator("#login-button");
  12 |     this.errorMessage = page.locator('[data-test="error"]');
  13 |   
  14 |   }
  15 | 
  16 |   async openurl(path = "/") {
> 17 |     await this.page.goto(path);
     |                     ^ Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://www.saucedemo.com/
  18 |   }
  19 | 
  20 |   async creditional(username, password) {
  21 |     await this.fill(this.username, username);
  22 |     await this.fill(this.password, password);
  23 |   }
  24 | 
  25 |   async loginclick() {
  26 |     await this.click(this.loginbutton);
  27 |   }
  28 |   async waitforpage() {
  29 |     await this.timeout();
  30 |   }
  31 |   async errormessage(expectedmessage) {
  32 |     await expect(this.errorMessage).toBeVisible();
  33 |     await expect(this.errorMessage).toHaveText(expectedmessage);
  34 |   }
  35 | }
  36 | 
```