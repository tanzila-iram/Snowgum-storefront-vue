import {
  useShippingProviderFactory,
  UseShippingProviderParams,
  Context
} from '@vue-storefront/core';
import { Shipment, ShippingMethod } from '@vue-storefront/spree-api/src/types';

const params: UseShippingProviderParams<Shipment[], ShippingMethod> = {
  load: async (context: Context) => {
    let shipments = await context.$spree.api.getShipments();
    if(shipments[0]?.availableShippingRates?.length){
      shipments[0].availableShippingRates.sort(function(a, b) {
      var nameA = a.name.toLowerCase().trim(), nameB = b.name.toLowerCase().trim();
        if(nameA < nameB) { return -1; }
         if(nameA > nameB) { return 1; }
         return 0;
     });
    }
    if(shipments[1]?.availableShippingRates?.length){
      shipments[1].availableShippingRates.sort(function(a, b) {
      var nameA = a.name.toLowerCase().trim(), nameB = b.name.toLowerCase().trim();
        if(nameA < nameB) { return -1; }
         if(nameA > nameB) { return 1; }
         return 0;
     });
    }
   
    return shipments;
  },

  save: async (context: Context, { shippingMethod ,customQuery}) => {
    try {
    let shipments = await context.$spree.api.saveShippingMethod({
      selectedShippingRates: shippingMethod,
      billingAddress:customQuery.billingAddress,
      specialInstructions:customQuery.specialInstructions
    });
    if(shipments[0]?.availableShippingRates?.length){
      shipments[0].availableShippingRates.sort(function(a, b) {
      var nameA = a.name.toLowerCase().trim(), nameB = b.name.toLowerCase().trim();
        if(nameA < nameB) { return -1; }
         if(nameA > nameB) { return 1; }
         return 0;
     });
    }
    if(shipments[1]?.availableShippingRates?.length){
      shipments[1].availableShippingRates.sort(function(a, b) {
      var nameA = a.name.toLowerCase().trim(), nameB = b.name.toLowerCase().trim();
        if(nameA < nameB) { return -1; }
         if(nameA > nameB) { return 1; }
         return 0;
     });
    }
    return shipments;
  } catch (e) {
    throw e.response?.data?.summary ? new Error(e.response.data.summary) : e;
  }
  }
};

export default useShippingProviderFactory<Shipment[], ShippingMethod>(params);
