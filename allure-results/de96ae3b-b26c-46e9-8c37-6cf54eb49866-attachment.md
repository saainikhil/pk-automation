# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\demo\healer-demo.spec.js >> Healer Demo Suite >> DEMO-HEALER-001: Verify Cart heading with intentionally incorrect locator
- Location: tests\e2e\demo\healer-demo.spec.js:8:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('incorrect-cart-heading')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByTestId('incorrect-cart-heading')

```

```yaml
- navigation "Main navigation":
  - link "Peddamma's Kitchen — Home":
    - /url: /
    - img "Peddamma's Kitchen logo"
    - text: Peddamma's Kitchen Homemade Andhra Food
  - list:
    - listitem:
      - link "Home":
        - /url: /
    - listitem:
      - link "Order Food":
        - /url: /products
    - listitem:
      - link "About":
        - /url: /about
    - listitem:
      - link "Contact":
        - /url: /contact
  - link "WhatsApp Order":
    - /url: https://wa.me/919876543210
    - text: WhatsApp
  - link "Cart, 0 items":
    - /url: /cart
  - button "Profile menu": test
- main:
  - navigation "Breadcrumb":
    - list:
      - listitem:
        - link "Home":
          - /url: /
      - listitem: Cart
  - text: 🛒
  - heading "Your cart is empty" [level=2]
  - paragraph: Looks like you haven't added anything yet. Browse our delicious homemade food!
  - link "Start Shopping":
    - /url: /products
- contentinfo:
  - heading "About Us" [level=4]
  - paragraph: Peddamma's Kitchen — Homemade Andhra food prepared with care, tradition and hygiene. 100% natural, no preservatives.
  - text: 🏠 100% Homemade ✅ No Preservatives 🏅 FSSAI Certified
  - heading "Quick Links" [level=4]
  - list:
    - listitem:
      - link "Home":
        - /url: /
    - listitem:
      - link "Order Food":
        - /url: /products
    - listitem:
      - link "About Us":
        - /url: /about
    - listitem:
      - link "Contact Us":
        - /url: /contact
    - listitem:
      - link "🛒 Cart":
        - /url: /cart
    - listitem:
      - link "📦 My Orders":
        - /url: /orders
    - listitem:
      - link "👤 My Profile":
        - /url: /profile
    - listitem:
      - link "Bulk Orders":
        - /url: /bulk-orders
  - heading "Contact" [level=4]
  - paragraph:
    - text: 📞
    - link "+91 98765 43210":
      - /url: tel:+919876543210
  - paragraph:
    - text: 📧
    - link "info@peddammaskitchen.com":
      - /url: mailto:info@peddammaskitchen.com
  - paragraph: 📍 Near Clock Tower, Anantapur, AP – 515001
  - paragraph: "🕐 Mon–Sat: 8:00 AM – 8:00 PM"
  - link "📸 Instagram":
    - /url: "#"
  - link "👍 Facebook":
    - /url: "#"
  - link "💬 WhatsApp":
    - /url: https://wa.me/919876543210
  - heading "Newsletter" [level=4]
  - paragraph: Subscribe for offers, new products and seasonal specials.
  - textbox "Email address for newsletter":
    - /placeholder: Your email address
  - button "Subscribe"
  - paragraph: "FSSAI License: Available on request"
  - text: © 2026 Peddamma's Kitchen. All Rights Reserved.
  - link "Privacy Policy":
    - /url: https://www.example.com/privacy
  - link "Terms of Use":
    - /url: https://www.example.com/terms
  - link "Contact":
    - /url: /contact
- link "WhatsApp Order":
  - /url: https://wa.me/919876543210
  - img "WhatsApp"
```

# Test source

```ts
  1  | // Temporary demonstration spec for the Playwright Healer agent.
  2  | // Intentionally uses an incorrect locator for the Cart heading; do not fix until demonstrating Healer.
  3  | 
  4  | import * as allure from 'allure-js-commons';
  5  | import { test, expect } from '../../fixtures/testFixtures.js';
  6  | 
  7  | test.describe('Healer Demo Suite', () => {
  8  |   test('DEMO-HEALER-001: Verify Cart heading with intentionally incorrect locator', async ({
  9  |     authenticatedPage,
  10 |     headerNav,
  11 |     urls,
  12 |     env,
  13 |   }) => {
  14 |     await allure.epic('Peddamma Kitchen');
  15 |     await allure.feature('Healer Demo');
  16 |     await allure.story('Intentional Locator Failure Demonstration');
  17 |     await allure.severity('minor');
  18 | 
  19 |     // 1. Authenticated user starts on Home via authenticatedPage fixture and opens Cart
  20 |     await headerNav.openCart();
  21 |     await expect(authenticatedPage).toHaveURL(urls.CART_PAGE, { timeout: env.timeouts.navigation });
  22 | 
  23 |     // 2. Intentionally incorrect locator for the Cart heading to demonstrate Healer diagnosis
  24 |     const intentionalWrongHeading = authenticatedPage.getByTestId('incorrect-cart-heading');
> 25 |     await expect(intentionalWrongHeading).toBeVisible();
     |                                           ^ Error: expect(locator).toBeVisible() failed
  26 |   });
  27 | });
  28 | 
```