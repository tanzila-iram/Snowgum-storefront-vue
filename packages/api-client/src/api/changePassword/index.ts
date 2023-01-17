import { ApiContext, ChangePasswordParams,ChangePasswordResponse } from '../../types';
import getCurrentBearerToken from '../authentication/getCurrentBearerToken';

export default async function changePassword({ client, config }: ApiContext, params: ChangePasswordParams): Promise<ChangePasswordResponse> {
  try{
  const { newPassword } = params;
  const bearerToken = await getCurrentBearerToken({ client, config });

  const passwordData = {user: {
    password: newPassword,
    password_confirmation: newPassword
  }};

  let myData={
    response:{},
    isPasswordChanged:false
  }
  const result =await client.account.update({ bearerToken }, passwordData);
  myData.response=result;
  if (result.isSuccess()) {
    myData.isPasswordChanged=true;
  }
  return myData;
}catch(e){
  throw e;
}
 
}
