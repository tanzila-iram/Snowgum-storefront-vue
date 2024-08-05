import { ApiContext } from '../../types';
import axios from 'axios';
import getCurrentBearerOrCartToken from '../authentication/getCurrentBearerOrCartToken';
import getAuthorizationHeaders from '../authentication/getAuthorizationHeaders';

export default async function getBrainTreeAuth({ client, config }: ApiContext) {
  try {
    const token = await getCurrentBearerOrCartToken({ client, config });
    const url = `${config.backendUrl}/api/v2/storefront/checkout/client_token`;
    const response = await axios.get(
      url,
      { headers: getAuthorizationHeaders(token) }
    );

    return {
      success: true,
      token: response.data.client_token
    };
  } catch (e) {
    return {
      success: false,
      message: 'Unexpected response from payment gateway, please try again, ' +
        'or please phone 03 8401 5907 (9am to 5pm Monday to Friday) for assistance'
    };
  }
}
