/* eslint-disable camelcase */
import { ApiContext, Cart } from '../../types';
import getCurrentBearerOrCartToken from '../authentication/getCurrentBearerOrCartToken';
import axios from "axios";
import { deserializeCart } from '../serializers/cart';
import { cartParams } from '../common/cart';
import { IToken } from '@spree/storefront-api-v2-sdk/types/interfaces/Token';
import getAuthorizationHeaders from '../authentication/getAuthorizationHeaders';


let newCartToken;

async function createCart({ client, config }: ApiContext, token: IToken): Promise<void> {
  const currency = await config.internationalization.getCurrency();
  const createCartResult = await client.cart.create(token, { ...cartParams, currency });

  if (createCartResult.isSuccess()) {
    const payload = createCartResult.success();
    const cart = deserializeCart(payload.data, payload.included, config,0);

    const isGuestUser = !(token?.bearerToken);
    newCartToken = payload.data.attributes.token;
    if (isGuestUser) {
      await config.auth.changeCartToken(newCartToken);
    }
  }
}


export default async function affiliateCode({ client, config }: ApiContext, affiliate_code: any): Promise<any> {
  let token = await getCurrentBearerOrCartToken({ client, config });
  const currency = await config.internationalization.getCurrency();

  let url = `${config.backendUrl}/api/v2/storefront/stores/spree?ac=${affiliate_code}`;
  let myHeaders;
  const result = await client.cart.show(token, { ...cartParams, currency });
  if (result.isFail()) {
    await createCart({ client, config }, token);
    let Token = {
      orderToken: newCartToken
    }
    myHeaders = getAuthorizationHeaders(Token);
  } else {
    myHeaders = getAuthorizationHeaders(token);
  }

  return await axios.get(url, {
    headers: myHeaders,
  }).then(function (response) {
    return response.data;
  })
    .catch(function (e) {
      let cusError = JSON.stringify(e.response.data);
      return Promise.reject(cusError);
    })

}
