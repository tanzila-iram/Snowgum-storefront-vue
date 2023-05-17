import { Logger } from '@vue-storefront/core';
import { ApiContext } from '../../types';
import getCurrentBearerOrCartToken from '../authentication/getCurrentBearerOrCartToken';
import axios from 'axios';
import getCurrentBearerToken from '../authentication/getCurrentBearerToken';
import getAuthorizationHeaders from '../authentication/getAuthorizationHeaders';

export default async function makeOrderEway({ client, config }: ApiContext,customBody:any):Promise <any> {

  const Token = await getCurrentBearerOrCartToken({ client, config });

  let  myHeaders = getAuthorizationHeaders(Token);

    return await axios.patch(
      `${config.backendUrl}/api/v2/storefront/checkout/complete`,customBody,
      {
        headers: myHeaders
      }
    ).then((response) =>{
      return response.data;
    }).catch((e) =>{
      let cusError = JSON.stringify(e.response.data);
      return Promise.reject(cusError);
    });
}
