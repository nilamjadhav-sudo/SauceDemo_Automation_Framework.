# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login_Param_JSONData.spec.js >> Invalid user lockedOut can log in
- Location: tests\Login_Param_JSONData.spec.js:23:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('[data-test="error"]')
Expected: "Epic sadface: Username and password do not match any user in this service"
Received: "Epic sadface: Sorry, this user has been locked out."
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('[data-test="error"]') with timeout 5000ms
  - waiting for locator('[data-test="error"]')
    14 × locator resolved to <h3 role="alert" data-test="error">…</h3>
       - unexpected value "Epic sadface: Sorry, this user has been locked out."

```

```yaml
- alert:
  - button "Dismiss error"
  - text: "Epic sadface: Sorry, this user has been locked out."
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
  13 |   }
  14 | 
  15 |   async openurl(path = "/") {
  16 |     await this.page.goto(path);
  17 |   }
  18 | 
  19 |   async creditional(username, password) {
  20 |     await this.fill(this.username, username);
  21 |     await this.fill(this.password, password);
  22 |   }
  23 | 
  24 |   async loginclick() {
  25 |     await this.click(this.loginbutton);
  26 |   }
  27 |   async waitforpage() {
  28 |     await this.timeout();
  29 |   }
  30 |   async errormessage() {
  31 |     await expect(this.errorMessage).toBeVisible();
> 32 |     await expect(this.errorMessage).toHaveText(MESSAGES.WRONG_USERNAME_PASSWORD);
     |                                     ^ Error: expect(locator).toHaveText(expected) failed
  33 |   }
  34 | }
  35 | 
```