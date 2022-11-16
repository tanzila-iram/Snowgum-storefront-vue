import axios from 'axios';
import getCurrentBearerToken from '../authentication/getCurrentBearerToken';
import getAuthorizationHeaders from '../authentication/getAuthorizationHeaders';
import { ApiContext } from '../../types';

export default async function buyGiftCard({ client, config }: ApiContext,body:{variant_id:String;email:String;name:String;note?:String;}): Promise<void> {
  const bearerToken = await getCurrentBearerToken({ client, config });
  if (!bearerToken) return;

  const url = config.backendUrl.concat(`/api/v2/storefront/gift_cards`);
const headers= {
  'Content-Type': 'application/json',
   ...getAuthorizationHeaders({ bearerToken })
}
 return await axios.post(url,body,
    {headers:headers
  })
}