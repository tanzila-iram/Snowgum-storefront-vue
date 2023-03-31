import {
  Context,
  useForgotPasswordFactory,
  UseForgotPasswordFactoryParams
} from '@vue-storefront/core';
import { PasswordResetResult } from '../types';

const factoryParams: UseForgotPasswordFactoryParams<PasswordResetResult> = {
  resetPassword: async (context: Context, { email }) => {
    try{
    await context.$spree.api.forgotPassword(email);

    return {};
  }catch (e) {
    throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
  }
  },

  setNewPassword: async (context: Context, { tokenValue, newPassword }) => {
    await context.$spree.api.resetPassword({
      token: tokenValue,
      password: newPassword
    });

    return {
      isPasswordChanged: true
    };
  }
};

const useForgotPassword = useForgotPasswordFactory<PasswordResetResult>(factoryParams);

export default useForgotPassword;
