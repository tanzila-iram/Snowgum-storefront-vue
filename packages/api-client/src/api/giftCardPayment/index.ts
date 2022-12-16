/* eslint-disable camelcase */
import { ApiContext } from '../../types';
import getCurrentBearerOrCartToken from '../authentication/getCurrentBearerOrCartToken';
import axios from "axios";

export default async function giftCardPayment({ client, config }: ApiContext, methodId: number, payload: any): Promise<void> {
  const token = await getCurrentBearerOrCartToken({ client, config });
  const currency = await config.internationalization.getCurrency();

  // let url = "https://admin.snowgum-uat.oz.to/api/v2/storefront/checkout"
  let url = config.backendUrl.concat("/api/v2/storefront/checkout")

//   let data={"order": {
//     "payments_attributes": [
//       {
//         "payment_method_id": methodId,
//         "source_attributes": {
//           "code": payload.code
//         }
//       }
//     ]
//   }}

  return await axios.patch(url, {order: {
    payments_attributes: [
      {
        payment_method_id: methodId,
        source_attributes: {
          code: payload.code
        }
      }
    ]
  }}, {
    headers: {
     Authorization: `Bearer ${token.bearerToken}`,
    },
 })
  
  
//   client.checkout.orderUpdate(token, {
//     order: {
//       payments_attributes: [
//         {
//           payment_method_id: methodId.toString()
//         }
//       ]
//     },
//     currency,
//     payment_source: {
//       [methodId]: payload
//     }
//   });

//   if (result.isFail()) {
//     throw result.fail();
//   }

}
