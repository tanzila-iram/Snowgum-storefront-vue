import { Address,BillingAddress, ApiContext } from '../../types';
import getCurrentBearerOrCartToken from '../authentication/getCurrentBearerOrCartToken';
import { serializeAddress,serializeBillingAddress } from '../serializers/address';

export default async function saveCheckoutBillingAddress({ client, config }: ApiContext, { billingAddress }: { billingAddress: BillingAddress }) {
  const token = await getCurrentBearerOrCartToken({ client, config });
  const currency = await config.internationalization.getCurrency();
  var ddss=serializeBillingAddress(billingAddress);

  const result = await client.checkout.orderUpdate(token, {
    order: { bill_address_attributes: serializeBillingAddress(billingAddress) },
    currency
  });

  if (result.isFail()) {
    throw result.fail();
  }
}
