const defaultFeatures = {
  spree42: {
    // Associate guest cart after the customer logs in. Requires Spree 4.3+
    associateGuestCart: false,
    // Fetch basic information about products from the `primary_variant` relationship. Requires Spree 4.3+
    fetchPrimaryVariant: false,
    useMenuApi: false
  },
  spree43: {
    associateGuestCart: true,
    fetchPrimaryVariant: true,
    useMenuApi: false
  },
  spree44: {
    associateGuestCart: true,
    fetchPrimaryVariant: true,
    useMenuApi: true
  }
};
// const bearerToken = async () => {
//   await config.auth.getOAuthToken();
//   if (!token) {
//     return;
//   }

//   const tokenExpiresAt = token.created_at + token.expires_in;
//   const currentTime = Date.now() / 1000;

//   if (currentTime < tokenExpiresAt) {
//     return token.access_token;
//   }

//   const result = await client.authentication.refreshToken({ refresh_token: token.refresh_token });
//   if (result.isFail()) {
//     await config.auth.removeOAuthToken();
//     await config.auth.removeCartToken();
//     Logger.error(result.fail());

//     return;
//   }

//   const newToken = result.success();
//   await config.auth.changeOAuthToken(newToken);

// }

// const orderTokenHeaderName = 'X-Spree-Order-Token';

// function getAuthorizationHeaders(token) {
//   if (token.bearerToken) {
//     return { Authorization: `Bearer ${token.bearerToken}` };
//   } else if (token.orderToken) {
//     return { [orderTokenHeaderName]: token.orderToken };
//   } else {
//     return {};
//   }
// }

module.exports = {
  integrations: {
    spree: {
      location: '@vue-storefront/spree-api/server',
      configuration: {
        backendUrl: process.env.BACKEND_URL,
        assetsUrl: process.env.ASSETS_URL,
        braintreeAuth:process.env.BRAINTREE_AUTHORIZATION,
        ewayAuth:process.env.EWAY_ENCRYPT_KEY,
        spreeFeatures: {
          ...defaultFeatures[process.env.SPREE_VERSION || 'spree43'],
          // Accepted wishlist values:
          // 'enabled' (Spree 4.4+)
          // 'legacy' (Spree older than 4.4 with spree_wishlist gem installed)
          // 'disabled' (Spree older than 4.4 without spree_wishlist gem)
          wishlist: 'disabled'
        }
      },
      // extensions: (extensions) => [
      //   ...extensions,
      //   {
      //     name: 'test',
      //     extendApiMethods: {
      //       testApiMethod: async ({ client, config }) => {
      
      //         const apiresponse = await axios(config.backendUrl.concat(`/api/v2/platform/taxonomies`), {
      //           method: 'GET',
      //           headers: getAuthorizationHeaders({ bearerToken })
      //         });
      //         return apiresponse
      //       }
      //     }
      //   }
      // ]
    }
  }
};
