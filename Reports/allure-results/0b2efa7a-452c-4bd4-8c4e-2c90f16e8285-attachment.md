# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkouttest.spec.js >> TC_CHECKOUT_CONFIRM_TEXT_05
- Location: tests\checkouttest.spec.js:51:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('..complete-text')
Expected: "Your order has been dispatched, and will arrive just as fast as the pony can get there!"
Error: SyntaxError: Failed to execute 'evaluate' on 'Document': The string '..complete-text' is not a valid XPath expression.
    at Object.queryAll (<anonymous>:6619:25)
    at InjectedScript._queryEngineAll (<anonymous>:7386:49)
    at InjectedScript.querySelectorAll (<anonymous>:7373:30)
    at eval (eval at evaluate (:377:30), <anonymous>:2:42)
    at UtilityScript.evaluate (<anonymous>:379:16)
    at UtilityScript.<anonymous> (<anonymous>:1:47)

Call log:
  - Expect "toHaveText" locator('..complete-text') with timeout 5000ms
  - waiting for locator('..complete-text')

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
      - generic [ref=e14]: "Checkout: Complete!"
    - main [ref=e16]:
      - img "Pony Express" [ref=e17]
      - heading "Thank you for your order!" [level=2] [ref=e18]
      - generic [ref=e19]: Your order has been dispatched, and will arrive just as fast as the pony can get there!
      - generic [ref=e20]:
        - button "Back Home" [ref=e21] [cursor=pointer]
        - button "Generate PDF order" [ref=e22] [cursor=pointer]
  - contentinfo [ref=e23]:
    - list [ref=e24]:
      - listitem [ref=e25]:
        - link "X" [ref=e26] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e27]:
        - link "Facebook" [ref=e28] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e29]:
        - link "LinkedIn" [ref=e30] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e31]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```