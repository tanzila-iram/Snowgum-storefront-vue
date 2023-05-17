/* eslint-disable camelcase */
import { ApiContext } from '../../types';
import getCurrentBearerOrCartToken from '../authentication/getCurrentBearerOrCartToken';

export default async function savePaymentMethodEway({ client, config }: ApiContext, methodId: number, payload: any): Promise<any> {
  const token = await getCurrentBearerOrCartToken({ client, config });
  const currency = await config.internationalization.getCurrency();


  const result = await client.checkout.orderUpdate(token, {
  order: {
        payments_attributes: [payload]
      }
    });

  if (result.isFail()) {
    throw result.fail();
  }
  return result.success();
}
