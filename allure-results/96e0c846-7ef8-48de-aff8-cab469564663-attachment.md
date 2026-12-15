# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\demo\healer-demo.spec.js >> Healer Demo Suite >> DEMO-HEALER-001: Verify Cart heading with intentionally incorrect locator
- Location: tests\e2e\demo\healer-demo.spec.js:8:3

# Error details

```
Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://peddammaskitchen.netlify.app/login
Call log:
  - navigating to "https://peddammaskitchen.netlify.app/login", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "This site can’t be reached" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: peddammaskitchen.netlify.app
      - text: ’s server IP address could not be found.
    - generic [ref=e10]:
      - paragraph [ref=e11]: "Try:"
      - list [ref=e12]:
        - listitem [ref=e13]: Checking the connection
        - listitem [ref=e14]:
          - link "Checking the proxy, firewall, and DNS configuration" [ref=e15] [cursor=pointer]:
            - /url: "#buttons"
        - listitem [ref=e16]:
          - link "Running Windows Network Diagnostics" [ref=e17] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e18]: ERR_NAME_NOT_RESOLVED
  - generic [ref=e19]:
    - button "Reload" [ref=e21] [cursor=pointer]
    - button "Details" [ref=e22] [cursor=pointer]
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