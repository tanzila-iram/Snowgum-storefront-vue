/* eslint-disable camelcase */
import { ApiContext } from '../../types';
import getCurrentBearerOrCartToken from '../authentication/getCurrentBearerOrCartToken';
import axios from 'axios';

export default async function removeStoreCredit({ client, config }: ApiContext): Promise<any> {
  const token = await getCurrentBearerOrCartToken({ client, config });
  const currency = await config.internationalization.getCurrency();

  const url = `${config.backendUrl}/api/v2/storefront/checkout/remove_store_credit`;

  return await axios.post(url, {}, {
    headers: {
      Authorization: `Bearer ${token.bearerToken}`,
      'Content-Type': 'application/json',
    },
  }).then(function (response) {
    return response.data;
  }).catch(function (e) {
    const cusError = JSON.stringify(e.response.data);
    return Promise.reject(cusError);
  });
}
