import env from '../config/env.js';

export default {
  LOGIN_PAGE: `${env.baseUrl}/login`,
  HOME_PAGE: `${env.baseUrl}/`,
  PRODUCT_PAGE: `${env.baseUrl}/products`,
  PROFILE_PAGE: `${env.baseUrl}/profile`,
  CART_PAGE: `${env.baseUrl}/cart`,
  CHECKOUT_PAGE: `${env.baseUrl}/checkout`,
  productDetail: (productId) => `${env.baseUrl}/product/${productId}`,
  buyNowCheckout: (productId, qty = 1) => `${env.baseUrl}/checkout?buyNow=${productId}&qty=${qty}`,
};
