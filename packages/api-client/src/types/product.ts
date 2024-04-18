import { AgnosticBreadcrumb, AgnosticGroupedFacet } from '@vue-storefront/core';

export type OptionValue = {
  id: number;
  type: string;
  name: string;
  position: number;
  presentation: string;
  image_preview: string;
  optionTypeId: number;
};

export type OptionType = {
  id: number;
  type: string;
  name: string;
  position: number;
  presentation: string;
};

export type ImageStyle = {
  height: string;
  width: string;
  url: string;
};

export type Image = {
  id: number;
  styles: ImageStyle[];
};

export type Property = {
  name: string;
  value: string;
};
export type Promotion = {
  name: string;
  description: string;
  code: string;
};

export type ProductVariant = {
  _id: number;
  _productId: number;
  _variantId: number;
  description: string;
  discontinue_on: string;
  _categoriesRef: string[];
  name: string;
  slug: string;
  meta_description:string;
  meta_title:string;
  meta_keywords:string
  sku: string;
  images: Image[];
  properties: Property[];
  promotions: Promotion[];
  breadcrumbs: AgnosticBreadcrumb[];
  optionTypes: OptionType[];
  optionValues: OptionValue[];
  inStock: boolean;
  price: {
    current: number;
    original: number;
  }
  displayPrice: string;
  member_price: string;
  active_variants:any;
  is_master:boolean;
};

export type ProductSearchMetadata = {
  totalPages: number;
  totalCount: number;
  count: number;
  facets: AgnosticGroupedFacet[];
}

export type ProductSearchResult = {
  data: ProductVariant[];
  meta: ProductSearchMetadata;
}
