# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SauceDemoInventory.spec.js >> TC_INV_11 — Open product details page Steps: Click a product name
- Location: tests\SauceDemoInventory.spec.js:104:6

# Error details

```
TimeoutError: locator.click: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' }).getByRole('link', { name: 'Sauce Labs Backpack' })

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
  51  |   async cartpageLink() {
  52  |     await this.click(this.cartLink);
  53  |   }
  54  | 
  55  |   async waitforpage() {
  56  |     await this.timeout();
  57  |   }
  58  | 
  59  |   async logout() {
  60  |     await this.click(this.menu);
  61  |     await this.click(this.logoutbutton);
  62  | 
  63  |   }
  64  | 
  65  |   async verifyinventoryproductcount(expectedcount) {
  66  |     await expect(this.inventoryItems).toHaveCount(expectedcount);
  67  | 
  68  |   }
  69  | 
  70  |   async verifyprodudedetails() {
  71  |     const count = 6;
  72  |     await this.verifyinventoryproductcount(count);
  73  | 
  74  | 
  75  |     for (let i = 0; i < count; i++) {
  76  | 
  77  |       const product = this.inventoryItems.nth(i);
  78  |       await expect(product.locator('.inventory_item_name')).toBeVisible();
  79  |       await expect(product.locator('.inventory_item_price')).toBeVisible();
  80  |       await expect(product.locator("//div[@class='inventory_item_img']//img")).toBeVisible();
  81  | 
  82  |     }
  83  | 
  84  |     console.log("Product Detalis are verifyed");
  85  | 
  86  |   }
  87  | 
  88  |   async readproductnameandverifyname(expectedNames = []) {
  89  | 
  90  |     for (let i = 0; i < expectedNames.length; i++) {
  91  |       const product = await this.itemName.nth(i);
  92  |       await expect(product).toHaveText(expectedNames[i])
  93  | 
  94  |       console.log("Verifyed Product Names are:", expectedNames[i]);
  95  | 
  96  | 
  97  |     }
  98  |   }
  99  |   async selectsorting(sortoption) {
  100 |     await this.sortdropdown.selectOption(sortoption);
  101 |   }
  102 | 
  103 | 
  104 |   async verifysorting(sortoption) {
  105 |     const productname = await this.itemName.allTextContents();
  106 |     const prices = await this.itemPrice.allTextContents();
  107 |     const actualprice = prices.map(price => parseFloat(price.replace('$', "")));
  108 |     let expectedprice;
  109 | 
  110 |     let sortname;
  111 |     if (sortoption === OPTIONS.ATOZ) {
  112 |       sortname = [...productname].sort((a, b) => a.localeCompare(b));
  113 |       expect(productname).toEqual(sortname);
  114 |     }
  115 |     else if (sortoption === OPTIONS.ZTOA) {
  116 |       sortname = [...productname].sort((a, b) => b.localeCompare(a));
  117 |       expect(productname).toEqual(sortname);
  118 |     }
  119 |     else if (sortoption === OPTIONS.LOWTOHIGH) {
  120 |       expectedprice = [...actualprice].sort((a, b) => a - b);
  121 |       expect(actualprice).toEqual(expectedprice);
  122 |     }
  123 |     else if (sortoption === OPTIONS.HIGHTOLOW) {
  124 |       expectedprice = [...actualprice].sort((a, b) => b - a);
  125 |       expect(actualprice).toEqual(expectedprice);
  126 |     }
  127 | 
  128 | 
  129 |   }
  130 | 
  131 | 
  132 |   async sortedproduct() {
  133 |     const sortproductname = await this.itemName.allTextContents();
  134 |     return sortproductname;
  135 | 
  136 |   }
  137 |   async sortedproductprice() {
  138 |     const prices = await this.itemPrice.allTextContents();
  139 |     return prices;
  140 |   }
  141 | 
  142 |   async removeproduct(productname) {
  143 |     const product = slugify(productname);
  144 |     const remove = await this.page.locator(`#remove-${product}`);
  145 |     await remove.click();
  146 |   }
  147 | 
  148 |   async clickproductname(productname) {
  149 | 
  150 |     const product = await (this.inventoryItems).filter({ hasText: productname }).getByRole("link", { name: productname });
> 151 |     await product.click();
      |                   ^ TimeoutError: locator.click: Timeout 5000ms exceeded.
  152 |     await this.waitforpage();
  153 |     await expect(page).toHaveURL(/inventory-item.html/);
  154 |     await expect(this.page.locator('.inventory_details_name')).toBeVisible();
  155 |     await expect(this.page.locator('.inventory_details_price')).toBeVisible();
  156 |     await expect(this.page.locator('//div[@data-test="inventory-item-desc"]')).toBeVisible();
  157 |     await expect(this.page.locator('#add-to-cart')).toBeVisible();
  158 | 
  159 |   }
  160 | 
  161 | 
  162 | }
  163 | 
  164 | 
  165 | 
  166 | export { Inventory };
  167 | 
```