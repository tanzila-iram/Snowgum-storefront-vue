/* eslint-disable camelcase */
import { ApiContext } from '../../types';
import getCurrentBearerOrCartToken from '../authentication/getCurrentBearerOrCartToken';
import axios from "axios";

export default async function giftCardPayment({ client, config }: ApiContext, methodId: number, payload: any): Promise<any> {
  const token = await getCurrentBearerOrCartToken({ client, config });
  const currency = await config.internationalization.getCurrency();

  if(!token.bearerToken){
    return;
  }

  let url = `${config.backendUrl}/api/v2/storefront/checkout`;

  return await axios.patch(url, {
    order: {
      payments_attributes: [
        {
          payment_method_id: methodId,
          source_attributes: {
            code: payload.code
          }
        }
      ]
    }
  }, {
    headers: {
      Authorization: `Bearer ${token.bearerToken}`,
    },
  }).then(function (response) {
    return response.data;
  })
    .catch(function (e) {
      let cusError = JSON.stringify(e.response.data);
      return Promise.reject(cusError);
    })

}
