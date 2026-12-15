# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\cart\cart.spec.js >> Shopping Cart Suite >> TC-CART-013: Populated cart persists across page.reload() and navigation across /, /products, and /cart @smoke
- Location: tests\e2e\cart\cart.spec.js:515:3

# Error details

```
Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://peddammaskitchen.netlify.app/login
Call log:
  - navigating to "https://peddammaskitchen.netlify.app/login", waiting until "load"

```

# Test source

```ts
  1  | import logger from '../utils/Logger.js';
  2  | 
  3  | class BasePage {
  4  |   constructor(page) {
  5  |     this.page = page;
  6  |   }
  7  | 
  8  |   async goto(url, options = {}) {
  9  |     logger.info(`Navigating to: ${url}`);
> 10 |     await this.page.goto(url, { timeout: 30_000, ...options });
     |                     ^ Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://peddammaskitchen.netlify.app/login
  11 |   }
  12 | 
  13 |   async getPageTitle() {
  14 |     return await this.page.title();
  15 |   }
  16 | 
  17 |   async getCurrentUrl() {
  18 |     return this.page.url();
  19 |   }
  20 | 
  21 |   async reload(options = {}) {
  22 |     await this.page.reload(options);
  23 |   }
  24 | 
  25 |   async isNavigationLinkVisible(linkText) {
  26 |     return await this.page.getByRole('link', { name: linkText }).isVisible();
  27 |   }
  28 | }
  29 | 
  30 | export default BasePage;
  31 | 
```