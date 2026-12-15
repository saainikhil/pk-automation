# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\login\login.spec.js >> Login & Authentication Suite >> TC-LOGIN-013: End-to-End Login, Profile menu verification, and Logout lifecycle @smoke
- Location: tests\e2e\login\login.spec.js:287:3

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('menu').getByRole('button', { name: 'Logout' })

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation "Main navigation" [ref=e4]:
    - generic [ref=e5]:
      - link "Peddamma's Kitchen — Home" [ref=e7] [cursor=pointer]:
        - /url: /
        - img "Peddamma's Kitchen logo" [ref=e8]
        - generic [ref=e9]:
          - generic [ref=e10]: Peddamma's Kitchen
          - generic [ref=e11]: Homemade Andhra Food
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link "Home" [ref=e14] [cursor=pointer]:
            - /url: /
        - listitem [ref=e15]:
          - link "Order Food" [ref=e16] [cursor=pointer]:
            - /url: /products
        - listitem [ref=e17]:
          - link "About" [ref=e18] [cursor=pointer]:
            - /url: /about
        - listitem [ref=e19]:
          - link "Contact" [ref=e20] [cursor=pointer]:
            - /url: /contact
      - generic [ref=e21]:
        - link "WhatsApp Order" [ref=e22] [cursor=pointer]:
          - /url: https://wa.me/919876543210
          - img [ref=e23]
          - generic [ref=e25]: WhatsApp
        - link "Cart, 0 items" [ref=e26] [cursor=pointer]:
          - /url: /cart
          - img [ref=e27]
        - generic [ref=e30]:
          - button "Profile menu" [expanded] [active] [ref=e31] [cursor=pointer]:
            - img [ref=e32]
            - generic [ref=e35]: test
          - menu [ref=e36]:
            - generic [ref=e38]: 👋 Hi, test!
            - menuitem "My Profile" [ref=e39] [cursor=pointer]:
              - img [ref=e40]
              - text: My Profile
            - menuitem "My Addresses" [ref=e43] [cursor=pointer]:
              - img [ref=e44]
              - text: My Addresses
            - menuitem "My Orders" [ref=e47] [cursor=pointer]:
              - img [ref=e48]
              - text: My Orders
            - menuitem "Logout" [ref=e51] [cursor=pointer]:
              - img [ref=e52]
              - text: Logout
  - main [ref=e56]:
    - generic [ref=e57]:
      - generic [ref=e58]:
        - heading "Authentic Homemade Taste from Peddamma's Kitchen" [level=1] [ref=e59]
        - paragraph [ref=e60]: Made with Love, Tradition & Pure Ingredients
        - generic [ref=e61]:
          - link "Order Now" [ref=e62] [cursor=pointer]:
            - /url: /products
          - link "Explore Menu" [ref=e63] [cursor=pointer]:
            - /url: "#products"
      - img "Assorted Andhra sweets and snacks" [ref=e65]
    - generic [ref=e66]:
      - generic [ref=e67]:
        - generic [ref=e69]:
          - generic [ref=e70]:
            - heading "7 Cups Sweet" [level=2] [ref=e71]
            - paragraph [ref=e72]: Rich, milky and nostalgic — made traditionally.
            - paragraph [ref=e73]: ₹320 / kg
            - link "Order Now" [ref=e74] [cursor=pointer]:
              - /url: /product/1
          - img "7 Cups Sweet" [ref=e76]
        - generic [ref=e78]:
          - generic [ref=e79]:
            - heading "Mango Pickle" [level=2] [ref=e80]
            - paragraph [ref=e81]: Tangy and spicy, bottled with care.
            - paragraph [ref=e82]: ₹250 / kg
            - link "Order Now" [ref=e83] [cursor=pointer]:
              - /url: /product/2
          - img "Mango Pickle" [ref=e85]
        - generic [ref=e87]:
          - generic [ref=e88]:
            - heading "Murukulu" [level=2] [ref=e89]
            - paragraph [ref=e90]: Crispy savory bites made fresh.
            - paragraph [ref=e91]: ₹220 / kg
            - link "Order Now" [ref=e92] [cursor=pointer]:
              - /url: /product/4
          - generic:
            - img "Murukulu"
        - generic [ref=e94]:
          - generic [ref=e95]:
            - heading "Karam Podi" [level=2] [ref=e96]
            - paragraph [ref=e97]: Spicy gun powder for rice and roti.
            - paragraph [ref=e98]: ₹180 / kg
            - link "Order Now" [ref=e99] [cursor=pointer]:
              - /url: /product/3
          - generic:
            - img "Karam Podi"
      - button "‹" [ref=e100] [cursor=pointer]
      - button "›" [ref=e101] [cursor=pointer]
    - generic [ref=e107]:
      - heading "Best Sellers" [level=2] [ref=e108]
      - generic [ref=e109]:
        - article "7 Cups Sweet, ₹320" [ref=e110] [cursor=pointer]:
          - generic [ref=e111]:
            - link [ref=e112]:
              - /url: /product/1
              - img [ref=e113]
            - generic [ref=e114]:
              - generic [ref=e115]: Best Seller
              - generic [ref=e116]: Recommended
            - generic [ref=e117]:
              - button "Add to favourites" [ref=e118]: 🤍
              - button "Share product" [ref=e120]: 📤
          - generic [ref=e121]:
            - generic [ref=e122]:
              - generic [ref=e123]: Sweets
              - generic "Vegetarian" [ref=e124]
            - heading "7 Cups Sweet" [level=3] [ref=e126]:
              - link "7 Cups Sweet" [ref=e127]:
                - /url: /product/1
            - paragraph [ref=e128]: Classic Andhra sweet with nuts & ghee
            - generic [ref=e129]:
              - 'generic "Rating: 4.8 out of 5" [ref=e130]': ★★★★⯨
              - generic [ref=e131]: "4.8"
              - generic [ref=e132]: (124 reviews)
            - generic [ref=e133]:
              - generic [ref=e134]: "Spice:"
              - generic [ref=e135]: None
            - generic [ref=e136]:
              - button "250g" [pressed] [ref=e137]
              - button "500g" [ref=e138]
              - button "1kg" [ref=e139]
            - generic [ref=e140]:
              - generic [ref=e141]: ₹320
              - generic [ref=e142]: ₹400
              - generic [ref=e143]: 20% OFF
            - generic [ref=e144]:
              - generic [ref=e145]: "Qty:"
              - generic [ref=e146]:
                - button "Decrease quantity" [disabled] [ref=e147]: −
                - generic [ref=e148]: "1"
                - button "Increase quantity" [ref=e149]: +
            - generic [ref=e150]:
              - text: 🚚
              - generic [ref=e151]: "Est. delivery: 2-3 days"
            - generic [ref=e152]:
              - button "Buy Now" [ref=e153]
              - button "🛒 Add to Cart" [ref=e154]
            - generic [ref=e155]:
              - button "Compare product" [ref=e157]: ⚖️ Compare
              - link "Details →" [ref=e158]:
                - /url: /product/1
        - article "Boondi Laddu, ₹350" [ref=e159] [cursor=pointer]:
          - generic [ref=e160]:
            - link [ref=e161]:
              - /url: /product/6
              - img [ref=e162]
            - generic [ref=e164]: Best Seller
            - generic [ref=e165]:
              - button "Add to favourites" [ref=e166]: 🤍
              - button "Share product" [ref=e168]: 📤
          - generic [ref=e169]:
            - generic [ref=e170]:
              - generic [ref=e171]: Sweets
              - generic "Vegetarian" [ref=e172]
            - heading "Boondi Laddu" [level=3] [ref=e174]:
              - link "Boondi Laddu" [ref=e175]:
                - /url: /product/6
            - paragraph [ref=e176]: Sweet boondi laddus in pure ghee
            - generic [ref=e177]:
              - 'generic "Rating: 4.9 out of 5" [ref=e178]': ★★★★⯨
              - generic [ref=e179]: "4.9"
              - generic [ref=e180]: (201 reviews)
            - generic [ref=e181]:
              - generic [ref=e182]: "Spice:"
              - generic [ref=e183]: None
            - generic [ref=e184]:
              - button "250g" [pressed] [ref=e185]
              - button "500g" [ref=e186]
              - button "1kg" [ref=e187]
            - generic [ref=e188]:
              - generic [ref=e189]: ₹350
              - generic [ref=e190]: ₹420
              - generic [ref=e191]: 17% OFF
            - generic [ref=e192]:
              - generic [ref=e193]: "Qty:"
              - generic [ref=e194]:
                - button "Decrease quantity" [disabled] [ref=e195]: −
                - generic [ref=e196]: "1"
                - button "Increase quantity" [ref=e197]: +
            - generic [ref=e198]:
              - text: 🚚
              - generic [ref=e199]: "Est. delivery: 2-3 days"
            - generic [ref=e200]:
              - button "Buy Now" [ref=e201]
              - button "🛒 Add to Cart" [ref=e202]
            - generic [ref=e203]:
              - button "Compare product" [ref=e205]: ⚖️ Compare
              - link "Details →" [ref=e206]:
                - /url: /product/6
        - article "Gongura Pickle, ₹230" [ref=e207] [cursor=pointer]:
          - generic [ref=e208]:
            - link [ref=e209]:
              - /url: /product/12
              - img [ref=e210]
            - generic [ref=e212]: Best Seller
            - generic [ref=e213]:
              - button "Add to favourites" [ref=e214]: 🤍
              - button "Share product" [ref=e216]: 📤
          - generic [ref=e217]:
            - generic [ref=e218]:
              - generic [ref=e219]: Pickles
              - generic "Vegetarian" [ref=e220]
            - heading "Gongura Pickle" [level=3] [ref=e222]:
              - link "Gongura Pickle" [ref=e223]:
                - /url: /product/12
            - paragraph [ref=e224]: Tangy gongura pickle, Andhra classic
            - generic [ref=e225]:
              - 'generic "Rating: 4.6 out of 5" [ref=e226]': ★★★★⯨
              - generic [ref=e227]: "4.6"
              - generic [ref=e228]: (91 reviews)
            - generic [ref=e229]:
              - generic [ref=e230]: "Spice:"
              - generic [ref=e231]: Hot
            - generic [ref=e232]:
              - button "250g" [pressed] [ref=e233]
              - button "500g" [ref=e234]
              - button "1kg" [ref=e235]
            - generic [ref=e236]:
              - generic [ref=e237]: ₹230
              - generic [ref=e238]: ₹280
              - generic [ref=e239]: 18% OFF
            - generic [ref=e240]:
              - generic [ref=e241]: "Qty:"
              - generic [ref=e242]:
                - button "Decrease quantity" [disabled] [ref=e243]: −
                - generic [ref=e244]: "1"
                - button "Increase quantity" [ref=e245]: +
            - generic [ref=e246]:
              - text: 🚚
              - generic [ref=e247]: "Est. delivery: 2-3 days"
            - generic [ref=e248]:
              - button "Buy Now" [ref=e249]
              - button "🛒 Add to Cart" [ref=e250]
            - generic [ref=e251]:
              - button "Compare product" [ref=e253]: ⚖️ Compare
              - link "Details →" [ref=e254]:
                - /url: /product/12
        - article "Boorelu, ₹300" [ref=e255] [cursor=pointer]:
          - generic [ref=e256]:
            - link [ref=e257]:
              - /url: /product/14
              - img [ref=e258]
            - generic [ref=e259]:
              - generic [ref=e260]: Best Seller
              - generic [ref=e261]: Recommended
            - generic [ref=e262]:
              - button "Add to favourites" [ref=e263]: 🤍
              - button "Share product" [ref=e265]: 📤
          - generic [ref=e266]:
            - generic [ref=e267]:
              - generic [ref=e268]: Sweets
              - generic "Vegetarian" [ref=e269]
            - heading "Boorelu" [level=3] [ref=e271]:
              - link "Boorelu" [ref=e272]:
                - /url: /product/14
            - paragraph [ref=e273]: Sweet lentil dumplings, festival special
            - generic [ref=e274]:
              - 'generic "Rating: 4.9 out of 5" [ref=e275]': ★★★★⯨
              - generic [ref=e276]: "4.9"
              - generic [ref=e277]: (113 reviews)
            - generic [ref=e278]:
              - generic [ref=e279]: "Spice:"
              - generic [ref=e280]: None
            - generic [ref=e281]:
              - button "250g" [pressed] [ref=e282]
              - button "500g" [ref=e283]
            - generic [ref=e284]:
              - generic [ref=e285]: ₹300
              - generic [ref=e286]: ₹360
              - generic [ref=e287]: 17% OFF
            - generic [ref=e288]:
              - generic [ref=e289]: "Qty:"
              - generic [ref=e290]:
                - button "Decrease quantity" [disabled] [ref=e291]: −
                - generic [ref=e292]: "1"
                - button "Increase quantity" [ref=e293]: +
            - generic [ref=e294]:
              - text: 🚚
              - generic [ref=e295]: "Est. delivery: 2-3 days"
            - generic [ref=e296]:
              - button "Buy Now" [ref=e297]
              - button "🛒 Add to Cart" [ref=e298]
            - generic [ref=e299]:
              - button "Compare product" [ref=e301]: ⚖️ Compare
              - link "Details →" [ref=e302]:
                - /url: /product/14
      - link "View All Products →" [ref=e304] [cursor=pointer]:
        - /url: /products
    - generic [ref=e305]:
      - heading "What Families Say" [level=2] [ref=e306]
      - generic [ref=e307]:
        - blockquote [ref=e308]:
          - text: "\"Tastes like home. Peddamma's 7 Cups Sweet is pure nostalgia.\" —"
          - strong [ref=e309]: S. Reddy
        - blockquote [ref=e310]:
          - text: "\"Fresh, hygienic and packed with love. My go-to for festivals!\" —"
          - strong [ref=e311]: Ananya
  - contentinfo [ref=e312]:
    - generic [ref=e313]:
      - generic [ref=e314]:
        - heading "About Us" [level=4] [ref=e315]
        - paragraph [ref=e316]: Peddamma's Kitchen — Homemade Andhra food prepared with care, tradition and hygiene. 100% natural, no preservatives.
        - generic [ref=e317]:
          - generic [ref=e318]: 🏠 100% Homemade
          - generic [ref=e319]: ✅ No Preservatives
          - generic [ref=e320]: 🏅 FSSAI Certified
      - generic [ref=e321]:
        - heading "Quick Links" [level=4] [ref=e322]
        - list [ref=e323]:
          - listitem [ref=e324]:
            - link "Home" [ref=e325] [cursor=pointer]:
              - /url: /
          - listitem [ref=e326]:
            - link "Order Food" [ref=e327] [cursor=pointer]:
              - /url: /products
          - listitem [ref=e328]:
            - link "About Us" [ref=e329] [cursor=pointer]:
              - /url: /about
          - listitem [ref=e330]:
            - link "Contact Us" [ref=e331] [cursor=pointer]:
              - /url: /contact
          - listitem [ref=e332]:
            - link "🛒 Cart" [ref=e333] [cursor=pointer]:
              - /url: /cart
          - listitem [ref=e334]:
            - link "📦 My Orders" [ref=e335] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e336]:
            - link "👤 My Profile" [ref=e337] [cursor=pointer]:
              - /url: /profile
          - listitem [ref=e338]:
            - link "Bulk Orders" [ref=e339] [cursor=pointer]:
              - /url: /bulk-orders
      - generic [ref=e340]:
        - heading "Contact" [level=4] [ref=e341]
        - generic [ref=e342]:
          - paragraph [ref=e343]:
            - text: 📞
            - link "+91 98765 43210" [ref=e344] [cursor=pointer]:
              - /url: tel:+919876543210
          - paragraph [ref=e345]:
            - text: 📧
            - link "info@peddammaskitchen.com" [ref=e346] [cursor=pointer]:
              - /url: mailto:info@peddammaskitchen.com
          - paragraph [ref=e347]: 📍 Near Clock Tower, Anantapur, AP – 515001
          - paragraph [ref=e348]: "🕐 Mon–Sat: 8:00 AM – 8:00 PM"
        - generic [ref=e349]:
          - link "📸 Instagram" [ref=e350] [cursor=pointer]:
            - /url: "#"
          - link "👍 Facebook" [ref=e351] [cursor=pointer]:
            - /url: "#"
          - link "💬 WhatsApp" [ref=e352] [cursor=pointer]:
            - /url: https://wa.me/919876543210
      - generic [ref=e353]:
        - heading "Newsletter" [level=4] [ref=e354]
        - paragraph [ref=e355]: Subscribe for offers, new products and seasonal specials.
        - generic [ref=e356]:
          - textbox "Email address for newsletter" [ref=e357]:
            - /placeholder: Your email address
          - button "Subscribe" [ref=e358] [cursor=pointer]
        - paragraph [ref=e359]: "FSSAI License: Available on request"
    - generic [ref=e360]:
      - generic [ref=e361]: © 2026 Peddamma's Kitchen. All Rights Reserved.
      - generic [ref=e362]:
        - link "Privacy Policy" [ref=e363] [cursor=pointer]:
          - /url: https://www.example.com/privacy
        - link "Terms of Use" [ref=e364] [cursor=pointer]:
          - /url: https://www.example.com/terms
        - link "Contact" [ref=e365] [cursor=pointer]:
          - /url: /contact
  - link "WhatsApp Order" [ref=e366] [cursor=pointer]:
    - /url: https://wa.me/919876543210
    - img "WhatsApp" [ref=e367]
```

# Test source

```ts
  1  | import BasePage from './basePage.js';
  2  | import logger from '../utils/Logger.js';
  3  | 
  4  | class HeaderNav extends BasePage {
  5  |   constructor(page) {
  6  |     super(page);
  7  | 
  8  |     this.profileMenuButton = page.getByTestId('profile-icon-btn');
  9  |     this.profileMenu = page.getByRole('menu');
  10 |     this.logoutButton = this.profileMenu.getByRole('button', { name: 'Logout' });
  11 |   }
  12 | 
  13 |   async openProfileMenu() {
  14 |     logger.info('Opening profile menu');
  15 |     await this.profileMenuButton.click();
  16 |   }
  17 | 
  18 |   getProfileGreeting(username) {
  19 |     return this.profileMenu.getByText(`Hi, ${username}`);
  20 |   }
  21 | 
  22 |   async logout() {
  23 |     logger.info('Logging out via profile menu');
  24 |     const isMenuVisible = await this.profileMenu.isVisible().catch(() => false);
  25 |     if (!isMenuVisible) {
  26 |       await this.openProfileMenu();
  27 |     }
> 28 |     await this.logoutButton.click();
     |                             ^ Error: locator.click: Test timeout of 60000ms exceeded.
  29 |   }
  30 | }
  31 | 
  32 | export default HeaderNav;
  33 | 
```