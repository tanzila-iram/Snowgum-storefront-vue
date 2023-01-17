import { ApiContext } from '../../types';
import getCurrentBearerToken from '../authentication/getCurrentBearerToken';
import { deserializeUser } from '../serializers/user';

export default async function getCurrentUser({ client, config }: ApiContext) {
  const bearerToken = await getCurrentBearerToken({ client, config });

  const response = await client.account.accountInfo({ bearerToken });
  if (response.isSuccess()) {
    return deserializeUser(response.success().data);
  } else {
    await config.auth.removeOAuthToken();
    await config.auth.removeCartToken();
    throw response.fail();
  }
}
