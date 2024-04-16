/* istanbul ignore file */

import {
  Context,
  useUserOrderFactory,
  UseUserOrderFactoryParams
} from '@vue-storefront/core';
import { OrdersResponse, OrderSearchParams } from '../types';

const params: UseUserOrderFactoryParams<OrdersResponse, OrderSearchParams> = {
  searchOrders: async (context: Context, params: OrderSearchParams): Promise<OrdersResponse> => {
    const { orderId, page, pageSize } = params || {};
    if (orderId) {
      return await context.$spree.api.getOrder({ orderId });
    }

    let userOrders = await context.$spree.api.getOrders({page, pageSize});

    if (userOrders?.length) {
      userOrders.sort(function(a, b) {
        var nameA = a._id, nameB = b._id;
        if (nameA > nameB) { return -1; }
        if (nameA < nameB) { return 1; }
        return 0;
      });
    }

    return userOrders;
  }
};

export default useUserOrderFactory<OrdersResponse, OrderSearchParams>(params);
