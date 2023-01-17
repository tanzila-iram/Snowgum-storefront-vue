import { Logger } from '@vue-storefront/core';
import { ApiContext } from '../../types';
import getCurrentBearerOrCartToken from '../authentication/getCurrentBearerOrCartToken';

export default async function makeOrder({ client, config }: ApiContext):Promise <any> {
  // try {
    const token = await getCurrentBearerOrCartToken({ client, config });
    const currency = await config.internationalization.getCurrency();

// return token;
  const result=  await client.checkout.complete(token, { currency });
    await config.auth.removeCartToken();
    if (result.isFail()) {
      throw result.fail();
    }

    return result.success();
  // } catch (e) {
    
  //   Logger.error(e);
  //   throw e;
  // }
}
