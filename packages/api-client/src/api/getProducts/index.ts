import { Logger } from '@vue-storefront/core';
import type { ApiContext, GetProductsParams, ProductSearchResult } from '../../types';
import { addHostToProductImages, deserializeLimitedVariants } from '../serializers/product';
import { deserializeSearchMetadata } from '../serializers/search';

export default async function getProducts({ client, config }: ApiContext, params: GetProductsParams): Promise<ProductSearchResult> {
  try {
    const currency = await config.internationalization.getCurrency();
    const { categoryId, term, optionTypeFilters, productPropertyFilters, priceFilter, page, itemsPerPage, sort } = params;
    let include;

    if (config.spreeFeatures.fetchPrimaryVariant) {
      include = 'primary_variant,default_variant,variants.option_values,option_types,taxons,images,advertised_promotions.products';
    } else {
      include = 'default_variant,variants.option_values,option_types,taxons,images,advertised_promotions.products';
    }

    const optionValueIds = optionTypeFilters?.map(filter => filter.optionValueId);
    const properties = productPropertyFilters?.reduce((result, filter) => {
      const separator = ',';
      const resultedValues = result[filter.productPropertyName]?.split(separator) || [];
      return {
        ...result,
        [filter.productPropertyName]: [...resultedValues, filter.productPropertyValue].join(separator)
      };
    }, {});
    let customItemsPerPage;
    if(typeof categoryId === 'undefined' || categoryId === null || !categoryId) {
      customItemsPerPage=false;
    }

    const result = await client.products.list(
      undefined,
      {
        filter: {
          taxons: categoryId,
          option_value_ids: optionValueIds?.join(','),
          // TODO update type definition in Spree Storefront SDK
          properties: properties as any,
          price: priceFilter,
          name: term
        },
        fields: {
          product: 'name,meta_description,meta_title,meta_keywords,slug,sku,description,primary_variant,default_variant,variants,option_types,taxons,member_price,advertised_promotions.products',
          variant: 'sku,meta_description,meta_title,meta_keywords,price,display_price,in_stock,product,images,option_values,is_master,attributes,advertised_promotions.products'
        },
        include,
        page,
        sort,
        per_page: itemsPerPage,
        currency,
        image_transformation:{
          size:"650x870",
        },
      }
    );

    if (result.isSuccess()) {
      const data = result.success();
      const productsData = addHostToProductImages(data, config);

      return {
        data: deserializeLimitedVariants(productsData),
        meta: deserializeSearchMetadata(data.meta, optionTypeFilters, productPropertyFilters)
      };
    } else {
      throw result.fail();
    }
  } catch (e) {
    Logger.error(e);
    throw e;
  }
}

