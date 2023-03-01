import { GetProductsParams } from '@vue-storefront/spree-api';
import { Context, useFacetFactory, FacetSearchResult } from '@vue-storefront/core';
import { SearchData, SearchParams } from '../types';
import { buildPriceFacet } from './price';

const factoryParams = {
  search: async (context: Context, params: FacetSearchResult<SearchData>): Promise<SearchData> => {
    const searchParams = params.input as SearchParams;

    let categories;
    if(searchParams.disableFilterNav && searchParams.disableFilterNav == true){
      categories = await context.$spree.api.getCategory({ categorySlug: searchParams.categorySlug,disableFilterNav:true });
    }else{
      categories = await context.$spree.api.getCategory({ categorySlug: searchParams.categorySlug,disableFilterNav:false });
    }
   
    let CategoryId = "";
    CategoryId = "" + categories.current?.id;
    if (searchParams?.categoryShowOnly && searchParams.categoryShowOnly.length > 0) {
      let categoryShowOnly = searchParams?.categoryShowOnly;

      if (categories.current?.items) {
        CategoryId = "";
        let totalAdded = 0;
        categories.current.items.map((obj, index) => {

          categoryShowOnly.map((val, key) => {

            if (obj?.id && obj?.slug && obj.slug == val) {
              if (totalAdded == 0) {
                CategoryId = "" + obj.id;
              } else {
                CategoryId += "," + obj.id;
              }
              totalAdded++;
            }
          })
        })
      }
    }else if(searchParams?.category_Id){
      CategoryId=searchParams.category_Id;
    }
    const getProductsParams: GetProductsParams = {
      categoryId: CategoryId,
      term: searchParams.term,
      optionTypeFilters: searchParams.selectedOptionTypeFilters,
      productPropertyFilters: searchParams.selectedProductPropertyFilters,
      priceFilter: searchParams.priceFilter,
      page: searchParams.page,
      itemsPerPage: searchParams.itemsPerPage,
      sort: searchParams.sort
    };

    const productsResponse = await context.$spree.api.getProducts(getProductsParams);

    const { data: products, meta: productsMeta } = productsResponse;

    const priceFacet = buildPriceFacet(searchParams.priceFilter);
    const facets = [...productsMeta.facets, priceFacet];

    return {
      categories,
      products,
      productsMeta,
      facets,
      itemsPerPage: searchParams.itemsPerPage,
      currentCategory:CategoryId
    };
  }
};

export default useFacetFactory<SearchData>(factoryParams);
