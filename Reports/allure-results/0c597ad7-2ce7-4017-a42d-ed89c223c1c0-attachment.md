# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SauceDemoInventory.spec.js >> TC_INV_10 — Remove product from inventory decreases badge
- Location: tests\SauceDemoInventory.spec.js:90:6

# Error details

```
TypeError: this.cartCount.isVisiable is not a function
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
      - generic [ref=e15]:
        - generic [ref=e16]: Products
        - generic [ref=e18] [cursor=pointer]:
          - generic [ref=e19]: Name (A to Z)
          - combobox "Sort products" [ref=e20]:
            - option "Name (A to Z)" [selected]
            - option "Name (Z to A)"
            - option "Price (low to high)"
            - option "Price (high to low)"
    - main [ref=e21]:
      - generic [ref=e24]:
        - generic [ref=e25]:
          - button "View details for Sauce Labs Backpack" [ref=e27] [cursor=pointer]:
            - img "Sauce Labs Backpack" [ref=e28]
          - generic [ref=e29]:
            - generic [ref=e30]:
              - button "View details for Sauce Labs Backpack" [ref=e31] [cursor=pointer]:
                - generic [ref=e32]: Sauce Labs Backpack
              - generic [ref=e33]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
            - generic [ref=e34]:
              - generic [ref=e35]: $29.99
              - button "Remove" [ref=e36] [cursor=pointer]
        - generic [ref=e37]:
          - button "View details for Sauce Labs Bike Light" [ref=e39] [cursor=pointer]:
            - img "Sauce Labs Bike Light" [ref=e40]
          - generic [ref=e41]:
            - generic [ref=e42]:
              - button "View details for Sauce Labs Bike Light" [ref=e43] [cursor=pointer]:
                - generic [ref=e44]: Sauce Labs Bike Light
              - generic [ref=e45]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
            - generic [ref=e46]:
              - generic [ref=e47]: $9.99
              - button "Add to cart" [ref=e48] [cursor=pointer]
        - generic [ref=e49]:
          - button "View details for Sauce Labs Bolt T-Shirt" [ref=e51] [cursor=pointer]:
            - img "Sauce Labs Bolt T-Shirt" [ref=e52]
          - generic [ref=e53]:
            - generic [ref=e54]:
              - button "View details for Sauce Labs Bolt T-Shirt" [ref=e55] [cursor=pointer]:
                - generic [ref=e56]: Sauce Labs Bolt T-Shirt
              - generic [ref=e57]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
            - generic [ref=e58]:
              - generic [ref=e59]: $15.99
              - button "Add to cart" [ref=e60] [cursor=pointer]
        - generic [ref=e61]:
          - button "View details for Sauce Labs Fleece Jacket" [ref=e63] [cursor=pointer]:
            - img "Sauce Labs Fleece Jacket" [ref=e64]
          - generic [ref=e65]:
            - generic [ref=e66]:
              - button "View details for Sauce Labs Fleece Jacket" [ref=e67] [cursor=pointer]:
                - generic [ref=e68]: Sauce Labs Fleece Jacket
              - generic [ref=e69]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
            - generic [ref=e70]:
              - generic [ref=e71]: $49.99
              - button "Add to cart" [ref=e72] [cursor=pointer]
        - generic [ref=e73]:
          - button "View details for Sauce Labs Onesie" [ref=e75] [cursor=pointer]:
            - img "Sauce Labs Onesie" [ref=e76]
          - generic [ref=e77]:
            - generic [ref=e78]:
              - button "View details for Sauce Labs Onesie" [ref=e79] [cursor=pointer]:
                - generic [ref=e80]: Sauce Labs Onesie
              - generic [ref=e81]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
            - generic [ref=e82]:
              - generic [ref=e83]: $7.99
              - button "Add to cart" [ref=e84] [cursor=pointer]
        - generic [ref=e85]:
          - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e87] [cursor=pointer]:
            - img "Test.allTheThings() T-Shirt (Red)" [ref=e88]
          - generic [ref=e89]:
            - generic [ref=e90]:
              - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e91] [cursor=pointer]:
                - generic [ref=e92]: Test.allTheThings() T-Shirt (Red)
              - generic [ref=e93]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
            - generic [ref=e94]:
              - generic [ref=e95]: $15.99
              - button "Add to cart" [ref=e96] [cursor=pointer]
  - contentinfo [ref=e97]:
    - list [ref=e98]:
      - listitem [ref=e99]:
        - link "X" [ref=e100] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e101]:
        - link "Facebook" [ref=e102] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e103]:
        - link "LinkedIn" [ref=e104] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e105]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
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
> 42  |     if (await this.cartCount.isVisiable()) {
      |                              ^ TypeError: this.cartCount.isVisiable is not a function
  43  |       await expect(this.cartCount).toHaveText(String(expected));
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
```