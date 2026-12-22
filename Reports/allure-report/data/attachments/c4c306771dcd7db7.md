# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SauceDemoInventory.spec.js >> TC_INV_06 — Sort by Price (low → high)
- Location: tests\SauceDemoInventory.spec.js:63:6

# Error details

```
TimeoutError: locator.selectOption: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('//select[@data-test="product-sort-container"]')
    - locator resolved to <select aria-label="Sort products" class="product_sort_container" data-test="product-sort-container">…</select>
  - attempting select option action
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
    - waiting 20ms
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
      - waiting 100ms
    10 × waiting for element to be visible and enabled
       - did not find some options
     - retrying select option action
       - waiting 500ms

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
  41  |     await expect(this.cartCount).toHaveText(String(expected));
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
> 93  |     await this.sortdropdown.selectOption(sortoption);
      |                             ^ TimeoutError: locator.selectOption: Timeout 5000ms exceeded.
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
  133 | 
  134 |     //const actualprice = prices.map(price => parseFloat(price.replace('$', "")));
  135 |     // const expectedprice = [...actualprice].sort((a, b) => b - a);
  136 |     //return parseFloat(b.replace('$', '')) - parseFloat(a.replace('$', ''));
  137 | 
  138 |   }
  139 | 
  140 | 
  141 | }
  142 | 
  143 | 
  144 | 
  145 | export { Inventory };
  146 | 
```