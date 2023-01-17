import {
  Context,
  Logger,
  useUserShippingFactory,
  UseUserShippingFactoryParams
} from '@vue-storefront/core';

const params: UseUserShippingFactoryParams<any, any> = {
  addAddress: async (context: Context, params?) => {
    try {
    await context.$spree.api.addAddress(params.address);
    const addresses = await context.$spree.api.getAddresses();
    return { addresses };
  } catch (e) {
    throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
  }
  },

  deleteAddress: async (context: Context, { address }) => {
    await context.$spree.api.deleteAddress(address?._id);
    const addresses = await context.$spree.api.getAddresses();
    return { addresses };
  },

  updateAddress: async (context: Context, params?) => {
    try {
    await context.$spree.api.updateAddress(params.address);
    const addresses = await context.$spree.api.getAddresses();
    return { addresses };
    } catch (e) {
      throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
    }
   
  },

  load: async (context: Context) => {
    const addresses = await context.$spree.api.getAddresses();
    // let addres2=addresses;
    addresses.sort(function(a, b) {
      // console.log(a," this is a ",b," this is b ");
      var nameA = a.addressLine1.toLowerCase().trim(), nameB = b.addressLine1.toLowerCase().trim();
        if(nameA < nameB) { return -1; }
         if(nameA > nameB) { return 1; }
         return 0;
     });
    //  console.log(addresses," this is addresses 1")

    //  addres2.sort((a, b) => a.addressLine1.localeCompare(b.addressLine1))
    //  console.log(addres2," this is address 2")
    return { addresses };
  },

  setDefaultAddress: async (context: Context) => {
    Logger.debug('Not implemented: Set default shipping address');
    const addresses = await context.$spree.api.getAddresses();
    return { addresses };
  }
};

export default useUserShippingFactory<any, any>(params);
