import { Logger } from '@vue-storefront/core';
import { ApiContext, Order } from '../../types';
import getCurrentBearerToken from '../authentication/getCurrentBearerToken';
import { deserializeCart } from '../serializers/cart';
import { cartParams } from '../common/cart';

export default async function getOrders({ client, config }: ApiContext,{page, pageSize, sort}): Promise<Order[]> {
  try {
    const token = await getCurrentBearerToken({ client, config });
    const response = await client.account.completedOrdersList({ bearerToken: token }, { ...cartParams, per_page: pageSize, page:page, sort, included:'meta' });
    if (response.isSuccess()) {
      const payload = response.success();
      return payload.data.map(order => deserializeCart(order, payload.included, config, payload.meta.total_count));
    } else {
      throw response.fail();
    }
  } catch (e) {
    Logger.error(e);
    throw e;
  }
}
