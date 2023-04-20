import { Address, ApiContext } from '../../types';
import getCurrentBearerOrCartToken from '../authentication/getCurrentBearerOrCartToken';
import { serializeAddress } from '../serializers/address';

export default async function saveShippingInstructions({ client, config }: ApiContext, { special_instructions }: { special_instructions: any }) {
  const token = await getCurrentBearerOrCartToken({ client, config });
  const currency = await config.internationalization.getCurrency();
  const result = await client.checkout.orderUpdate(token, {
    order: { special_instructions: special_instructions },
    currency
  });

  if (result.isFail()) {
    return result.fail();
  }
}


