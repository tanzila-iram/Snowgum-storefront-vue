import { Order } from '../types';
import { UseMakeOrder, useMakeOrderFactory, Context } from '@vue-storefront/core';
import useCart from '../useCart';
import { Cart } from '../types';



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

const factoryParams = {
  provide() {
    return useCart();
  },

  make: async (context: Context,cart:Cart): Promise<Order> => {
    try{
   const makeData= await context.$spree.api.makeOrder();
    context.setCart({_id: 0, lineItems: []});
    return undefined;
    }catch(e){
      throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
    }
  }
};

const useMakeOrder: () => UseMakeOrder<Order> = useMakeOrderFactory<Order>(factoryParams);

export default useMakeOrder;
