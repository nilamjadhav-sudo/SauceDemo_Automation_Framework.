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
> 41  |     await expect(this.cartCount).toHaveText(String(expected));
      |                                  ^ Error: expect(locator).toHaveText(expected) failed
  42  |   }
  43  | 
  44  |   async cartpageLink() {
  45  |     await this.click(this.cartLink);
  46  |   }
  47  | 
  48  |   async waitforpage() {
  49  |     await this.timeout();
  50  |   }
  51  | 
  52  |   async logout() {
  53  |     await this.click(this.menu);
  54  |     await this.click(this.logoutbutton);
  55  | 
  56  |   }
  57  | 
  58  |   async verifyinventoryproductcount(expectedcount) {
  59  |     await expect(this.inventoryItems).toHaveCount(expectedcount);
  60  | 
  61  |   }
  62  | 
  63  |   async verifyprodudedetails() {
  64  |     const count = 6;
  65  |     await this.verifyinventoryproductcount(count);
  66  | 
  67  | 
  68  |     for (let i = 0; i < count; i++) {
  69  | 
  70  |       const product = this.inventoryItems.nth(i);
  71  |       await expect(product.locator('.inventory_item_name')).toBeVisible();
  72  |       await expect(product.locator('.inventory_item_price')).toBeVisible();
  73  |       await expect(product.locator("//div[@class='inventory_item_img']//img")).toBeVisible();
  74  | 
  75  |     }
  76  | 
  77  |     console.log("Product Detalis are verifyed");
  78  | 
  79  |   }
  80  | 
  81  |   async readproductnameandverifyname(expectedNames = []) {
  82  | 
  83  |     for (let i = 0; i < expectedNames.length; i++) {
  84  |       const product = await this.itemName.nth(i);
  85  |       await expect(product).toHaveText(expectedNames[i])
  86  | 
  87  |       console.log("Verifyed Product Names are:", expectedNames[i]);
  88  | 
  89  | 
  90  |     }
  91  |   }
  92  |   async selectsorting(sortoption) {
  93  |     await this.sortdropdown.selectOption(sortoption);
  94  |   }
  95  | 
  96  | 
  97  |   async verifysorting(sortoption) {
  98  |     const productname = await this.itemName.allTextContents();
  99  |     const prices = await this.itemPrice.allTextContents();
  100 |     const actualprice = prices.map(price => parseFloat(price.replace('$', "")));
  101 |     let expectedprice;
  102 | 
  103 |     let sortname;
  104 |     if (sortoption === OPTIONS.ATOZ) {
  105 |       sortname = [...productname].sort((a, b) => a.localeCompare(b));
  106 |       expect(productname).toEqual(sortname);
  107 |     }
  108 |     else if (sortoption === OPTIONS.ZTOA) {
  109 |       sortname = [...productname].sort((a, b) => b.localeCompare(a));
  110 |       expect(productname).toEqual(sortname);
  111 |     }
  112 |     else if (sortoption === OPTIONS.LOWTOHIGH) {
  113 |       expectedprice = [...actualprice].sort((a, b) => a - b);
  114 |       expect(actualprice).toEqual(expectedprice);
  115 |     }
  116 |     else if (sortoption === OPTIONS.HIGHTOLOW) {
  117 |       expectedprice = [...actualprice].sort((a, b) => b - a);
  118 |       expect(actualprice).toEqual(expectedprice);
  119 |     }
  120 | 
  121 | 
  122 |   }
  123 | 
  124 | 
  125 |   async sortedproduct() {
  126 |     const sortproductname = await this.itemName.allTextContents();
  127 |     return sortproductname;
  128 | 
  129 |   }
  130 |   async sortedproductprice() {
  131 |     const prices = await this.itemPrice.allTextContents();
  132 |     return prices;
  133 |   }
  134 | 
  135 |   async removeproduct(productname) {
  136 |     const product = slugify(productname);
  137 |     const remove = await this.page.locator(`#remove-${product}`);
  138 |     await remove.click();
  139 | 
  140 |   }
  141 | 
```