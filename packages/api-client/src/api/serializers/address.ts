// import { AccountAddressAttr } from '@spree/storefront-api-v2-sdk/types/interfaces/Account';
// import { IAddress } from '@spree/storefront-api-v2-sdk/types/interfaces/attributes/Address';
import { Address,BillingAddress,IAddressBilling,IAddress } from '../../types';
import { JsonApiDocument } from '@spree/storefront-api-v2-sdk/types/interfaces/JsonApi';

// /var/www/html/projects/vue/gum2/snowgum-frontend/node_modules/@spree/storefront-api-v2-sdk/types/interfaces/JsonApi.d.ts
export const deserializeAddress = (apiAddress: AccountAddressAttr): Address => ({
  _id: apiAddress.id,
  firstName: apiAddress.attributes.firstname,
  lastName: apiAddress.attributes.lastname,
  company: apiAddress.attributes.company,
  addressLine1: apiAddress.attributes.address2,
  addressLine2: apiAddress.attributes.address1,
  postalCode: apiAddress.attributes.zipcode,
  city: apiAddress.attributes.city,
  state: apiAddress.attributes.state_name,
  country: apiAddress.attributes.country_iso,
  phone: apiAddress.attributes.phone,
  label: apiAddress.attributes.label,

});

export const serializeAddress = (address: Address): IAddress => ({
  firstname: address.firstName,
  lastname: address.lastName,
  company: address.company,
  business_name: address.addressLine1,
  address2: address.addressLine1,  
  address1: address.addressLine2,
  zipcode: address.postalCode,
  city: address.city,
  state_name: address.state,
  country_iso: address.country,
  phone: address.phone,
  label: address.label
});
export const serializeBillingAddress = (address: BillingAddress): IAddressBilling => ({
  firstname: address.firstName,
  lastname: address.lastName,
  company: address.company,
  address2: address.addressLine1,
  address1: address.addressLine2,
  zipcode: address.postalCode,
  city: address.city,
  state_name: address.state,
  country_iso: address.country,
  phone: address.phone,
  authority_to_leave:(address.authority_to_leave || 0),        
  label: address.label,
});

export interface AccountAddressAttr extends JsonApiDocument {
  attributes: IAddress;
}
