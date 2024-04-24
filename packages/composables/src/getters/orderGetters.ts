/* istanbul ignore file */

import { UserOrderGetters } from '@vue-storefront/core';
import { Order, OrderItem } from '../types';

// export const getDate = (order: Order): string => order ? new Date(order.completedAt).toLocaleString('en-US') : '';
export const getDate = (order: Order): string => {
  if (!order) return '';
  const date = new Date(order.completedAt);
  const day = date?.getDate()?.toString()?.padStart(2, '0');
  const month = (date?.getMonth() + 1)?.toString()?.padStart(2, '0');
  const year = date?.getFullYear();
  let hours = date?.getHours();
  const minutes = date?.getMinutes()?.toString()?.padStart(2, '0');
  const seconds = date?.getSeconds()?.toString()?.padStart(2, '0');
  const amPm = hours >= 12 ? 'PM' : 'AM';
  if (hours === 0) {
    hours = 12; 
  } else if (hours > 12) {
    hours -= 12; 
  }
  const formattedHours = hours?.toString()?.padStart(2, '0');
  return `${day}/${month}/${year}, ${formattedHours}:${minutes}:${seconds} ${amPm}`;
};


export const getId = (order: Order): string => order?.number || '';

export const getStatus = (order: Order): string => order?.state || '';

export const getPrice = (order: Order): number | null => order?.totalAmount || 0;

export const getItems = (order: Order): any[] => order?.lineItems || [];

export const getItemVariantId = (item: OrderItem): string => item?._variantId || 0;

export const getItemSku = (item: OrderItem): string => item?.sku || '';

export const getItemSlug = (item: OrderItem): string => item?.slug || '';

export const getItemName = (item: OrderItem): string => item?.name || '';

export const getItemQty = (item: OrderItem): number => item?.qty || 0;

export const getItemPrice = (item: OrderItem): number => item?.price?.current || 0;

export const getClubPrice = (item: OrderItem): number => item?.club_price || 0;

export const getFormattedPrice = (price: number) => String(price);

export const getOrdersTotal = (orders: any): number => orders?.length || 0;

export const getOrderVariantId = (item:any) => item?._variantId || 0;

const orderGetters: UserOrderGetters<Order, OrderItem> = {
  getDate,
  getId,
  getStatus,
  getPrice,
  getItems,
  getItemVariantId,
  getItemSku,
  getItemSlug,
  getItemName,
  getItemQty,
  getItemPrice,
  getFormattedPrice,
  getOrdersTotal,
  getOrderVariantId,
  getClubPrice,
};

export default orderGetters;
