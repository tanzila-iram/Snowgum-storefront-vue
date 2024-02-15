export type Address = {
  _id: string;
  firstName: string;
  lastName: string;
  company: string;
  addressLine1: string;
  addressLine2: string;
  postalCode: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  label?:string;
};

export type BillingAddress = {
  _id: string;
  firstName: string;
  lastName: string;
  company: string;
  addressLine1: string;
  addressLine2: string;
  postalCode: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  authority_to_leave:any;
  label?:string;
};

export type AddressWithEmail = Address & {
  email: string | undefined;
}

export type ShippingRate = {
  id: string;
  methodId: string;
  name: string;
  selected: boolean;
  cost: string;
};

export type Shipment = {
  id: string;
  availableShippingRates: ShippingRate[];
}
export interface IAddressBilling {
  firstname: string;
  lastname: string;
  address1: string;
  address2: string;  
  business_name?: string;
  city: string;
  zipcode: string;
  state_name: string;
  country_iso: string;
  phone?: string;
  company?: string;
  authority_to_leave:any;
  label?:string;
}

export interface IAddress {
  firstname: string;
  lastname: string;
  address1: string;
  address2: string;  
  business_name?: string;
  city: string;
  zipcode: string;
  state_name: string;
  country_iso: string;
  phone?: string;
  company?: string;
  label?:string;
}

