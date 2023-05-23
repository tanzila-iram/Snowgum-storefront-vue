import { Address, ApiContext } from '../../types';
import getCurrentBearerOrCartToken from '../authentication/getCurrentBearerOrCartToken';
import { serializeAddress,serializeBillingAddress } from '../serializers/address';

export default async function saveShippingInstructions({ client, config }: ApiContext, { special_instructions }: { special_instructions: any },{billingAddress}:{billingAddress:any}) {
  const token = await getCurrentBearerOrCartToken({ client, config });
  const currency = await config.internationalization.getCurrency();
  const result = await client.checkout.orderUpdate(token, {
    order: { special_instructions: special_instructions,
      bill_address_attributes:serializeBillingAddress(billingAddress) },
    currency
  });

  if (result.isFail()) {
    return result.fail();
  }
}


