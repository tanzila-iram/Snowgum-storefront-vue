import { JsonApiDocument } from '@spree/storefront-api-v2-sdk/types/interfaces/JsonApi';
import { CouponCode as CouponCodeAttr } from '@spree/storefront-api-v2-sdk/types/interfaces/endpoints/CartClass';
import { Cart, OrderPromotion, LineItem, ApiConfig, ShipmentItem, shipmentMethod } from '../../types';
import { deserializeAddress } from './address';

const findAttachment = (attachments: any[], id: string, type: string) => {
  return attachments.find(e => e.id === id && e.type === type);
};

const formatImageUrl = (styles: any[], config: any): string => {
  const assetsUrl = config.assetsUrl || config.backendUrl;
  let coverImage = styles[0];

  styles.forEach(img => {
    if (img.height > coverImage.height)
      coverImage = img;
  });

  return assetsUrl.concat(coverImage.url);
};

const formatOptions = (optionsText: string) => {
  const optionsArray = optionsText.split(', ');
  return optionsArray.reduce((options, e) => {
    const key = e.split(': ')[0].toLowerCase();
    const value = e.split(': ')[1];
    return { ...options, [key]: value };
  }, {});
};

const deserializeLineItem = (lineItem: any, attachments: JsonApiDocument[], config: ApiConfig): LineItem => {
  const variant = findAttachment(attachments, lineItem.relationships.variant.data.id, 'variant');
  const product = findAttachment(attachments, variant.relationships.product.data.id, 'product');
  const variantImagesData = variant.relationships.images.data;
  const productImagesData = product.relationships.images.data;

  const imagesData = variantImagesData.length > 0 ? variantImagesData : productImagesData;
  const image = findAttachment(attachments, imagesData[0]?.id, 'image');

  const imageUrl = image ? formatImageUrl(image.attributes.styles, config) : '';

  return {
    id: parseInt(lineItem.id, 10),
    _variantId: parseInt(variant.id, 10),
    description: lineItem.attributes.description,
    _categoriesRef: [],
    name: lineItem.attributes.name,
    sku: '',
    slug: lineItem.attributes.slug,
    image: imageUrl,
    price: {
      original: lineItem.attributes.recommended_retail_price,
      current: lineItem.attributes.recommended_retail_price,
      // original: lineItem.attributes.price
      // current: lineItem.attributes.price
    },
    displayPrice: lineItem.attributes.display_price,
    RRP:lineItem.attributes.recommended_retail_price,
    displayTotal: lineItem.attributes.display_total,
    qty: lineItem.attributes.quantity,
    options: formatOptions(lineItem.attributes.options_text),
    club_price: lineItem.attributes.club_price
  };
};

const deserializeShipmentItem = (lineItem: any, attachments: JsonApiDocument[], config: ApiConfig): ShipmentItem => {
  return {
    id: parseInt(lineItem.id, 10),
    attributes: {
      number: lineItem.attributes.number,
      final_price: lineItem.attributes.final_price,
      display_final_price: lineItem.attributes.display_final_price,
      state: lineItem.attributes.state,
      shipped_at: lineItem.attributes.shipped_at,
      tracking_id: lineItem.attributes.tracking,
    },
  };
};

const deserializeShipmentMethod = (lineItem: any, attachments: JsonApiDocument[], config: ApiConfig): shipmentMethod => {
  return {
    id: parseInt(lineItem.id, 10),
    attributes: {
      name: lineItem.attributes.name,
      selected: lineItem.attributes.selected,
      final_price: lineItem.attributes.final_price,
      display_final_price: lineItem.attributes.display_final_price,
      cost: lineItem.attributes.cost,
      display_cost: lineItem.attributes.display_cost,
      tax_amount: lineItem.attributes.tax_amount,
      display_tax_amount: lineItem.attributes.display_tax_amount,
      shipping_method_id: lineItem.attributes.shipping_method_id,
      free: lineItem.attributes.free,
    },
  };
};


const filterIncludedLineItems = (included: any[], apiCart) => {
  const cartItemIds = apiCart.relationships.line_items.data.map(l => l.id);
  return included.filter(e => e.type === 'line_item' && cartItemIds.includes(e.id));
};

const filterIncludedShipmentItems = (included: any[]) => {
  return included.filter(e => e.type === 'shipment');
};

const filterIncludedShipmentMethod = (included: any[]) => {
  return included.filter(e => e.type === 'shipping_rate');
};

const deserializeOrderPromotion = (orderPromotion: any): OrderPromotion => {
  return {
    id: parseInt(orderPromotion.id, 10),
    name: orderPromotion.attributes.name,
    amount: orderPromotion.attributes.display_amount
  };
};

const filterIncludedOrderPromotions = (included: any[], apiCart) => {
  const promotionIds = apiCart.relationships.promotions.data.map(p => p.id);

  return included.filter(e => e.type === 'promotion' && promotionIds.includes(e.id));
};

const findAddress = (data, included) => {
  const shippingAddressId = data.relationships.shipping_address.data?.id || undefined;
  const billingAddressId = data.relationships.billing_address.data?.id || undefined;

  const shippingAddress = findAttachment(included, shippingAddressId, 'address');
  const billingAddress = findAttachment(included, billingAddressId, 'address');

  return {
    shipping: shippingAddress ? deserializeAddress(shippingAddress) : undefined,
    billing: billingAddress ? deserializeAddress(billingAddress) : undefined
  };
};

export const deserializeCart = (apiCart: any, included: any[], config: any, itemTotalCount? :any): Cart => {
  return {
    _id: parseInt(apiCart.id, 10),
    metaItemTotalCount : itemTotalCount,
    email: apiCart.attributes.email,
    number: apiCart.attributes.number,
    state: apiCart.attributes.state,
    total: apiCart.attributes.display_total,
    totalAmount: parseFloat(apiCart.attributes.total),
    itemTotalAmount: parseFloat(apiCart.attributes.item_total),
    itemTotal: apiCart.attributes.display_item_total,
    shipTotal: apiCart.attributes.display_ship_total,
    shipTotalAmount: parseFloat(apiCart.attributes.ship_total),
    taxTotalAmount: parseFloat(apiCart.attributes.tax_total),
    adjustmentTotal: apiCart.attributes.display_adjustment_total,
    orderPromotions: filterIncludedOrderPromotions(included, apiCart).map(orderPromotion => deserializeOrderPromotion(orderPromotion)),
    lineItems: filterIncludedLineItems(included, apiCart).map(item => deserializeLineItem(item, included, config)),
    shipmentItems: filterIncludedShipmentItems(included).map(item => deserializeShipmentItem(item, included, config)),
    shipmentMethods: filterIncludedShipmentMethod(included).map(item => deserializeShipmentMethod(item, included, config)),
    itemCount: apiCart.attributes.item_count,
    address: findAddress(apiCart, included),
    completedAt: apiCart.attributes.completed_at,
    token: apiCart.attributes.token,
    club_price_savings: parseFloat(apiCart.attributes.club_price_savings),
    currency: apiCart?.attributes.currency,
    gift_card: apiCart?.attributes.gift_card,
    balance: apiCart?.attributes.balance
  }
};

export const serializeCouponCode = (couponCode: string): CouponCodeAttr => ({
  coupon_code: couponCode
});
