/* istanbul ignore file */

import {
  Context,
  useCartFactory,
  UseCartFactoryParams,
} from '@vue-storefront/core';
import { Cart, LineItem, ProductVariant } from '../types';

const loadOrCreateCartToken = async (
  context: Context,
  currentCart: Cart
): Promise<string> => {
  if (currentCart && currentCart.token) {
    return currentCart.token;
  }

  const cart = await context.$spree.api.getOrCreateCart();
  return cart.token;
};

const params: UseCartFactoryParams<Cart, LineItem, ProductVariant> = {
  load: async (context: Context) => {
    const cart = await context.$spree.api.getCart();
    return cart;
  },

  addItem: async (
    context: Context,
    { currentCart, product, quantity }
  ) => {
    try {
      const token = await loadOrCreateCartToken(context, currentCart);
     const  cart2 = await context.$spree.api.addToCart({
        variantId: product._variantId,
        quantity,
        token,
      });
      // const cart = await context.$spree.api.getCart();
      // return cart;
      return cart2;
    }catch (e) {
        throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
      }
  },

  removeItem: async (context: Context, { currentCart, product }) => {
    try {
    const token = await loadOrCreateCartToken(context, currentCart);
    const cart2 = await context.$spree.api.removeFromCart({
      lineItemId: product.id,
      token,
    });
    const cart = await context.$spree.api.getCart();
    return cart;
    // return cart2
  }catch (e) {
    throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
  }
  },

  updateItemQty: async (
    context: Context,
    { currentCart, product, quantity }
  ) => {
    try{
    const token = await loadOrCreateCartToken(context, currentCart);
    const cart2 = await context.$spree.api.updateItemQuantity({
      lineItemId: product.id,
      quantity,
      token,
    });
    // const cart = await context.$spree.api.getCart();
    // return cart;
    return cart2;
  }catch (e) {
    throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
  }
  },

  clear: async (context: Context, { currentCart }) => {
    try{
    const token = await loadOrCreateCartToken(context, currentCart);
    await context.$spree.api.clearCart({ token });
    const cart2 = await context.$spree.api.getCart();
    // const cart = await context.$spree.api.getCart();
    // return cart;
    return cart2;
  }catch (e) {
    throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
  }
  },

  applyCoupon: async (context: Context, { currentCart, couponCode }) => {
    const token = await loadOrCreateCartToken(context, currentCart);
    try {
      await context.$spree.api.applyCoupon({ token, couponCode });
    } catch (e) {
      throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
    }
    const cart = await context.$spree.api.getCart();
    return { updatedCart: cart };
  },

  removeCoupon: async (context: Context, { currentCart, couponCode }) => {
    const token = await loadOrCreateCartToken(context, currentCart);
    try {
    await context.$spree.api.removeCoupon({ token, couponCode });
  } catch (e) {
    throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
  }
    const cart = await context.$spree.api.getCart();
    return { updatedCart: cart };
  },

  isInCart: (_context: Context, { currentCart, product }) => {
    if (!currentCart || !currentCart.lineItems) {
      return false;
    }

    return (
      currentCart.lineItems.find((e) => e._variantId === product._variantId) !==
      undefined
    );
  },
};

export default useCartFactory<Cart, LineItem, ProductVariant, any>(params);
