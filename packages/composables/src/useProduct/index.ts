import {
  Context,
  useProductFactory,
  ProductsSearchParams,
  UseProductFactoryParams,
} from '@vue-storefront/core';
import { ProductsResponse } from '../types';

const params: UseProductFactoryParams<ProductsResponse, any> = {
  productsSearch: async (
    context: Context,
    params: ProductsSearchParams
  ): Promise<ProductsResponse> => {
    if (params.slug) {
      const { slug, categoryId } = params;
      if (categoryId) {
        const productVariants = await context.$spree.api.getProduct({
          slug: slug,
          categoryId: categoryId,
        });
        return productVariants;
      } else {
        const productVariants = await context.$spree.api.getProduct({ slug });
        return productVariants;
      }
    } else {
      const { customQuery, ...searchParams } = params;
      const productsResponse = await context.$spree.api.getProducts(
        searchParams,
        customQuery
      );
      const products = productsResponse.data;
      return products;
    }
  },
};

export default useProductFactory<ProductsResponse, any>(params);
