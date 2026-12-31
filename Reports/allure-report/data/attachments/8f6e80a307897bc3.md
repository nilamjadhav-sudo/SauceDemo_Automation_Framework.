# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SauceDemoInventory.spec.js >> TC_INV_10 — Remove product from inventory decreases badge
- Location: tests\SauceDemoInventory.spec.js:90:6

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('.shopping_cart_badge')
Expected: "0"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('.shopping_cart_badge') with timeout 5000ms
  - waiting for locator('.shopping_cart_badge')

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
  1   | import { test as base, expect } from "@playwright/test";
  2   | import { BasePage } from "./Basepage";
  3   | import { slugify } from "../../utils/stringUtils.js";
  4   | import { OPTIONS } from "../../utils/constant.js";
  5   | 
  6   | 
  7   | class Inventory extends BasePage {
  8   |   constructor(page) {
  9   |     super(page);
  10  |     this.page = page;
  11  |     this.inventoryItems = page.locator(".inventory_item");
  12  |     this.itemName = page.locator(".inventory_item_name ");
  13  |     this.itemPrice = page.locator(".inventory_item_price");
  14  |     this.itemImg = page.locator("//div[@class='inventory_item_img']//img");
  15  |     this.cartLink = page.locator(".shopping_cart_link");
  16  |     this.cartCount = page.locator(".shopping_cart_badge");
  17  |     this.menu = page.locator('//button[text()="Open Menu"]');
  18  |     this.logoutbutton = page.locator("#logout_sidebar_link");
  19  |     this.sortdropdown = page.locator('//select[@data-test="product-sort-container"]');
  20  | 
  21  | 
  22  |   }
  23  |   //Add signle product to cart
  24  |   async addtoCart(productName) {
  25  |     const proName = slugify(productName);
  26  |     const AddtoCart = this.page.locator(`#add-to-cart-${proName}`);
  27  |     await AddtoCart.click();
  28  |   }
  29  | 
  30  | 
  31  |   //add multiple product to cart
  32  |   async addmultipleproducttocart(productNames = []) {
  33  |     for (const name of productNames) {
  34  |       console.log("Adding product:", name);
  35  | 
  36  |       await this.addtoCart(name);
  37  |     }
  38  |   }
  39  | 
  40  |   async cartProductCount(expected) {
  41  | 
  42  |     if ((await this.cartCount).isVisible()) {
> 43  |       await expect(this.cartCount).toHaveText(String(expected));
      |                                    ^ Error: expect(locator).toHaveText(expected) failed
  44  |     }
  45  | 
  46  |     return 0;
  47  | 
  48  |   }
  49  | 
  50  |   async cartpageLink() {
  51  |     await this.click(this.cartLink);
  52  |   }
  53  | 
  54  |   async waitforpage() {
  55  |     await this.timeout();
  56  |   }
  57  | 
  58  |   async logout() {
  59  |     await this.click(this.menu);
  60  |     await this.click(this.logoutbutton);
  61  | 
  62  |   }
  63  | 
  64  |   async verifyinventoryproductcount(expectedcount) {
  65  |     await expect(this.inventoryItems).toHaveCount(expectedcount);
  66  | 
  67  |   }
  68  | 
  69  |   async verifyprodudedetails() {
  70  |     const count = 6;
  71  |     await this.verifyinventoryproductcount(count);
  72  | 
  73  | 
  74  |     for (let i = 0; i < count; i++) {
  75  | 
  76  |       const product = this.inventoryItems.nth(i);
  77  |       await expect(product.locator('.inventory_item_name')).toBeVisible();
  78  |       await expect(product.locator('.inventory_item_price')).toBeVisible();
  79  |       await expect(product.locator("//div[@class='inventory_item_img']//img")).toBeVisible();
  80  | 
  81  |     }
  82  | 
  83  |     console.log("Product Detalis are verifyed");
  84  | 
  85  |   }
  86  | 
  87  |   async readproductnameandverifyname(expectedNames = []) {
  88  | 
  89  |     for (let i = 0; i < expectedNames.length; i++) {
  90  |       const product = await this.itemName.nth(i);
  91  |       await expect(product).toHaveText(expectedNames[i])
  92  | 
  93  |       console.log("Verifyed Product Names are:", expectedNames[i]);
  94  | 
  95  | 
  96  |     }
  97  |   }
  98  |   async selectsorting(sortoption) {
  99  |     await this.sortdropdown.selectOption(sortoption);
  100 |   }
  101 | 
  102 | 
  103 |   async verifysorting(sortoption) {
  104 |     const productname = await this.itemName.allTextContents();
  105 |     const prices = await this.itemPrice.allTextContents();
  106 |     const actualprice = prices.map(price => parseFloat(price.replace('$', "")));
  107 |     let expectedprice;
  108 | 
  109 |     let sortname;
  110 |     if (sortoption === OPTIONS.ATOZ) {
  111 |       sortname = [...productname].sort((a, b) => a.localeCompare(b));
  112 |       expect(productname).toEqual(sortname);
  113 |     }
  114 |     else if (sortoption === OPTIONS.ZTOA) {
  115 |       sortname = [...productname].sort((a, b) => b.localeCompare(a));
  116 |       expect(productname).toEqual(sortname);
  117 |     }
  118 |     else if (sortoption === OPTIONS.LOWTOHIGH) {
  119 |       expectedprice = [...actualprice].sort((a, b) => a - b);
  120 |       expect(actualprice).toEqual(expectedprice);
  121 |     }
  122 |     else if (sortoption === OPTIONS.HIGHTOLOW) {
  123 |       expectedprice = [...actualprice].sort((a, b) => b - a);
  124 |       expect(actualprice).toEqual(expectedprice);
  125 |     }
  126 | 
  127 | 
  128 |   }
  129 | 
  130 | 
  131 |   async sortedproduct() {
  132 |     const sortproductname = await this.itemName.allTextContents();
  133 |     return sortproductname;
  134 | 
  135 |   }
  136 |   async sortedproductprice() {
  137 |     const prices = await this.itemPrice.allTextContents();
  138 |     return prices;
  139 |   }
  140 | 
  141 |   async removeproduct(productname) {
  142 |     const product = slugify(productname);
  143 |     const remove = await this.page.locator(`#remove-${product}`);
```