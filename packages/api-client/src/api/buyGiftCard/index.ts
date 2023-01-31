import axios from 'axios';
import getCurrentBearerToken from '../authentication/getCurrentBearerToken';
import getAuthorizationHeaders from '../authentication/getAuthorizationHeaders';
import { ApiContext } from '../../types';

export default async function buyGiftCard({ client, config }: ApiContext,body:{variant_id:String;email:String;name:String;note?:String;}): Promise<any> {
  const bearerToken = await getCurrentBearerToken({ client, config });
  if (!bearerToken){
return false;
  }
console.log(bearerToken," this is berer token")
  const url = `${config.backendUrl}/api/v2/storefront/gift_card/add_item`;
const headers= {
  'Content-Type': 'application/json',
   ...getAuthorizationHeaders({ bearerToken })
}
 return await axios.post(url,body,
    {headers:headers
  }).then(function(response) {
    return response;
  })
  .catch(function (e) {
    // if(e?.response?.data?.error){
    //   console.log(" inside Error ")
    //   throw new Error(e.response.data.error);
    // }
   let cusError= JSON.stringify(e.response.data);
    return Promise.reject(cusError);
  })
// return result;
}