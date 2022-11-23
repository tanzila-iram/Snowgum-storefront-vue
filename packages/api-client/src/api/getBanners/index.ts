import { Logger } from '@vue-storefront/core';
import axios from 'axios';
import { ApiContext } from '../../types';
// import getCurrentBearerToken from '../authentication/getCurrentBearerToken';

export default async function getBanners({ client, config }: ApiContext) {

  // const bearerToken = await getCurrentBearerToken({ client, config });
  try{

    const url = config.backendUrl.concat(`/api/v2/storefront/stores/spree?include=slides`);
  
    const response = await axios({url,method:'GET'})
    return response.data
  }catch(e){
    Logger.error(e)
    throw e;
  }

  // return axios.get(url,
  //   {params: {
  //         include: 'slides'
  //       }
  // }
  // )
}
