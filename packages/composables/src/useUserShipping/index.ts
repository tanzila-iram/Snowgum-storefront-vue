import {
  Context,
  Logger,
  useUserShippingFactory,
  UseUserShippingFactoryParams
} from '@vue-storefront/core';

const sortAddress = async(context: Context) =>{
  let addresses = await context.$spree.api.getAddresses();
  addresses.sort(function(a, b) {
    if(a.addresLine1 && b.addressLine1){
    var nameA = a.addressLine1.toLowerCase().trim(), nameB = b.addressLine1.toLowerCase().trim();
      if(nameA < nameB) { return -1; }
       if(nameA > nameB) { return 1; }
       return 0;
    }else{
      return 1;
    }
   });
   return addresses;
}

const params: UseUserShippingFactoryParams<any, any> = {
  addAddress: async (context: Context, params?) => {
    try {
    await context.$spree.api.addAddress(params.address);
    // const addresses = await context.$spree.api.getAddresses();
    const addresses=await sortAddress(context);
    return { addresses };
  } catch (e) {
    throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
  }
  },

  deleteAddress: async (context: Context, { address }) => {
    await context.$spree.api.deleteAddress(address?._id);
    // const addresses = await context.$spree.api.getAddresses();
    const addresses=await sortAddress(context);
    return { addresses };
  },

  updateAddress: async (context: Context, params?) => {
    try {
    await context.$spree.api.updateAddress(params.address);
    // const addresses = await context.$spree.api.getAddresses();
    const addresses=await sortAddress(context);
    return { addresses };
    } catch (e) {
      throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
    }
   
  },

  load: async (context: Context) => {
    // const addresses = await context.$spree.api.getAddresses();
    const addresses=await sortAddress(context);
    return { addresses };
  },

  setDefaultAddress: async (context: Context) => {
    Logger.debug('Not implemented: Set default shipping address');
    // const addresses = await context.$spree.api.getAddresses();
    const addresses=await sortAddress(context);
    return { addresses };
  }
};

export default useUserShippingFactory<any, any>(params);
