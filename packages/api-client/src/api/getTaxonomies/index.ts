import axios from 'axios';
import getCurrentBearerToken from '../authentication/getCurrentBearerToken';
import getAuthorizationHeaders from '../authentication/getAuthorizationHeaders';
import { ApiContext } from '../../types';

export default async function getTaxonomies({ client, config }: ApiContext,params:String): Promise<void> {
  const bearerToken = await getCurrentBearerToken({ client, config });
  if (!bearerToken) return;

  const url = config.backendUrl.concat(`/api/v2/storefront/taxonomies`);

  await axios(url, {
    method:'GET',
    params:params,
    headers: getAuthorizationHeaders({ bearerToken })
  });
}