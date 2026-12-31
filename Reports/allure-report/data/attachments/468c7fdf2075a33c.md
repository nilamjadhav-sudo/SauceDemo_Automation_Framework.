# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SauceDemoInventory.spec.js >> TC_INV_15 - Handle the FaceBook Window on inventory page 
- Location: tests\SauceDemoInventory.spec.js:129:6

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "Facebook"
Received: "Sauce Labs | Facebook"
Timeout:  5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    6 × locator resolved to <html lang="en" dir="ltr" id="facebook" class="_9dls __fb-light-mode">…</html>
      - unexpected value "Sauce Labs"
    7 × locator resolved to <html lang="en" dir="ltr" id="facebook" class="_9dls __fb-light-mode">…</html>
      - unexpected value "Sauce Labs | Facebook"

```

```yaml
- banner:
  - button "Facebook":
    - img "Facebook"
  - textbox "Email or phone"
  - textbox "Password"
  - button "Log in"
  - link "Forgotten account?":
    - /url: https://www.facebook.com/recover/initiate?ars=royal_blue_bar
- dialog:
  - button "Close"
  - text: See more from Sauce Labs Email address or phone number
  - textbox "Email address or phone number"
  - text: Password
  - textbox "Password"
  - button "Log in to Facebook": Log in
  - link "Forgotten password?":
    - /url: https://www.facebook.com/recover/initiate?ars=royal_blue_bar
  - text: or
  - button "Create new account"
```

# Test source

```ts
  111 |       console.log("Verifyed Product Names are:", expectedNames[i]);
  112 | 
  113 | 
  114 |     }
  115 |   }
  116 |   async selectsorting(sortoption) {
  117 |     await this.sortdropdown.selectOption(sortoption);
  118 |   }
  119 | 
  120 | 
  121 |   async verifysorting(sortoption) {
  122 |     const productname = await this.itemName.allTextContents();
  123 |     const prices = await this.itemPrice.allTextContents();
  124 |     const actualprice = prices.map(price => parseFloat(price.replace('$', "")));
  125 |     let expectedprice;
  126 | 
  127 |     let sortname;
  128 |     if (sortoption === OPTIONS.ATOZ) {
  129 |       sortname = [...productname].sort((a, b) => a.localeCompare(b));
  130 |       expect(productname).toEqual(sortname);
  131 |     }
  132 |     else if (sortoption === OPTIONS.ZTOA) {
  133 |       sortname = [...productname].sort((a, b) => b.localeCompare(a));
  134 |       expect(productname).toEqual(sortname);
  135 |     }
  136 |     else if (sortoption === OPTIONS.LOWTOHIGH) {
  137 |       expectedprice = [...actualprice].sort((a, b) => a - b);
  138 |       expect(actualprice).toEqual(expectedprice);
  139 |     }
  140 |     else if (sortoption === OPTIONS.HIGHTOLOW) {
  141 |       expectedprice = [...actualprice].sort((a, b) => b - a);
  142 |       expect(actualprice).toEqual(expectedprice);
  143 |     }
  144 | 
  145 | 
  146 |   }
  147 | 
  148 | 
  149 |   async sortedproduct() {
  150 |     const sortproductname = await this.itemName.allTextContents();
  151 |     return sortproductname;
  152 | 
  153 |   }
  154 |   async sortedproductprice() {
  155 |     const prices = await this.itemPrice.allTextContents();
  156 |     return prices;
  157 |   }
  158 | 
  159 |   async removeproduct(productname) {
  160 |     const product = slugify(productname);
  161 |     const remove = await this.page.locator(`#remove-${product}`);
  162 |     await remove.click();
  163 |   }
  164 | 
  165 |   async clickproductname(productname) {
  166 | 
  167 |     const product = await (this.itemName).filter({ hasText: productname });
  168 |     await product.click();
  169 |     await this.waitforpage();
  170 |     await expect(this.page).toHaveURL(/inventory-item.html/);
  171 |     await expect(this.page.locator('.inventory_details_name')).toBeVisible();
  172 |     await expect(this.page.locator('.inventory_details_price')).toBeVisible();
  173 |     await expect(this.page.locator('//div[@data-test="inventory-item-desc"]')).toBeVisible();
  174 |     await expect(this.page.locator('#add-to-cart')).toBeVisible();
  175 | 
  176 |   }
  177 | 
  178 |   async HandleXwindow() {
  179 | 
  180 |     const [popup] = await Promise.all([
  181 |       this.page.waitForEvent("popup"),
  182 |       this.socialX.click()
  183 | 
  184 |     ]);
  185 | 
  186 |     console.log("Popup capture successfully");
  187 |     console.log("Total Windows are:", this.page.context().pages().length);
  188 |     await expect(popup).toHaveURL(/saucelabs/);
  189 | 
  190 |   }
  191 | 
  192 |   async HandleLNwindow() {
  193 |     const [popup] = await Promise.all([
  194 |       this.page.waitForEvent("popup"),
  195 |       this.linkedIN.click()
  196 |     ]);
  197 | 
  198 |     console.log("Popup caputre successfully");
  199 |     console.log("Total windows are:", this.page.context().pages().length);
  200 |     await expect(popup).toHaveURL(/linkedin/);
  201 |   }
  202 | 
  203 |   async HandleFacebookWindow() {
  204 |     const [popup] = await Promise.all([
  205 |       this.page.waitForEvent("popup"),
  206 |       this.facebook.click()
  207 |     ]);
  208 |     console.log("Popup capture successfully");
  209 |     console.log("Total Windows are:", this.page.context().pages().length);
  210 |     await expect(popup).toHaveURL(/facebook/);
> 211 |     await expect(popup).toHaveTitle("Facebook");
      |                         ^ Error: expect(page).toHaveTitle(expected) failed
  212 |   }
  213 | 
  214 | }
  215 | 
  216 | 
  217 | 
  218 | export { Inventory };
  219 | 
```