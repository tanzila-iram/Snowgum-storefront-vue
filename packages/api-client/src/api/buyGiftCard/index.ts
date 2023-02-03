import axios from 'axios';
import getCurrentBearerToken from '../authentication/getCurrentBearerToken';
import getCurrentBearerOrCartToken from '../authentication/getCurrentBearerOrCartToken';
import getAuthorizationHeaders from '../authentication/getAuthorizationHeaders';
import { ApiContext } from '../../types';
import { cartParams } from '../common/cart';
import { IToken } from '@spree/storefront-api-v2-sdk/types/interfaces/Token';


async function createCart({ client, config }: ApiContext, token: IToken): Promise<void> {
  const currency = await config.internationalization.getCurrency();
  const createCartResult = await client.cart.create(token, { ...cartParams, currency });
}

export default async function buyGiftCard({ client, config }: ApiContext, body: { variant_id: String; email: String; name: String; note?: String; }): Promise<any> {
  const bearerToken = await getCurrentBearerToken({ client, config });
  if (!bearerToken) {
    return false;
  }
  const token = await getCurrentBearerOrCartToken({ client, config });
  const currency = await config.internationalization.getCurrency();
  const result = await client.cart.show(token, { ...cartParams, currency });


  if (result.isFail()) {
    await createCart({ client, config }, token);
  }
  const url = `${config.backendUrl}/api/v2/storefront/gift_card/add_item`;
  const headers = {
    'Content-Type': 'application/json',
    ...getAuthorizationHeaders({ bearerToken })
  }
  return await axios.post(url, body,
    {
      headers: headers
    }).then(function (response) {
      return response;
    })
    .catch(function (e) {

      let cusError = JSON.stringify(e.response.data);
      return Promise.reject(cusError);
    })

}