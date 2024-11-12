import { Address } from './checkout';

export type OrderPromotion = {
    id: number;
    name: string;
    amount: string;
};

export type LineItem = {
  id: number;
  _variantId: number;
  description: string;
  _categoriesRef: string[];
  name: string;
  sku: string;
  slug: string;
  image: string;
  price: {
    original: number;
    current: number;
  };
  displayPrice: string;
  RRP:string;
  displayTotal: string;
  qty: number;
  options: {
    [key: string]: string
  },
  club_price: string,
  productName: string
};

export type ShipmentItem = {
  id: number;
  attributes: {
    number: string;
    final_price:string;
    display_final_price:string;
    state:string;
    shipped_at:string;
    tracking_id: string;
  };
}

export type shipmentMethod = {
  id:number;
  attributes: {
    name: string;
    selected:boolean;
    final_price:string;
    display_final_price:string;
    cost:string;
    display_cost:string;
    tax_amount:string;
    display_tax_amount:string;
    shipping_method_id:string;
    free:boolean;
  }
}

export type Cart = {
  _id: number;
  email: string;
  number: string;
  state: string;
  total: string;
  totalAmount: number;
  itemTotal: string;
  itemTotalAmount: number;
  shipTotal: string;
  shipTotalAmount: number;
  taxTotalAmount: number;
  adjustmentTotal: string;
  orderPromotions: OrderPromotion[];
  lineItems: LineItem[];
  shipmentItems:ShipmentItem[]
  shipmentMethods:shipmentMethod[]
  itemCount: number;
  completedAt: Date;
  token: string;
  address: {
    shipping: Address;
    billing: Address;
  };
  club_price_savings?:number;
  currency?:string;
  gift_card?:number;
  balance?:number;
  metaItemTotalCount:number;
};

export type Order = Cart;

export type AddToCartParams = {
  token: string;
  variantId: string;
  quantity: number;
};

export type ApplyCouponParams = {
  token: string;
  couponCode: string;
};

export type ClearCartParams = {
  token: string;
}

export type GetChangeCartParams = {
  currency: string;
  newCurrency: string;
}
