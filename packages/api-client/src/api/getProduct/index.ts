import { Logger } from '@vue-storefront/core';
import { ApiContext, GetProductParams, ProductVariant } from '../../types';
import { addHostToProductImages, deserializeSingleProductVariants } from '../serializers/product';

export default async function getProduct({ client, config }: ApiContext, { slug, categoryId }: GetProductParams): Promise<ProductVariant[]> {
  const currency = await config.internationalization.getCurrency();

  let include;

  if (config.spreeFeatures.fetchPrimaryVariant) {
    include = 'primary_variant,default_variant,variants.option_values,option_types,product_properties,taxons,taxons.parent,images,advertised_promotions.products';
  } else {
    include = 'default_variant,variants.option_values,option_types,product_properties,taxons,taxons.parent,images,advertised_promotions.products';
  }

  const result = await client.products.show(
    slug,
    undefined,
    {
      fields: {
        product: 'name,meta_description,meta_title,meta_keywords,slug,sku,description,primary_variant,default_variant,variants,option_types,product_properties,taxons,member_price,discontinue_on,not_discontinued,active_variants',
        variant: 'sku,meta_description,meta_title,meta_keywords,price,display_price,in_stock,product,images,option_values,is_master,attributes,discontinue_on,not_discontinued'
      },
      include,
      currency,
      image_transformation:{
        size:"650x870",
      },
    }
  );

  if (result.isSuccess()) {
    try {
      const data = result.success();
      const productsData = addHostToProductImages(data, config);
      if (categoryId) {
        var cusProductsData = productsData;
        if (cusProductsData?.data.relationships) {
          var customCategory = { id: categoryId, type: "taxon" };
          cusProductsData.data.relationships['current_category'] = categoryId;
        }
        const deserializedVariants = deserializeSingleProductVariants(cusProductsData);
        return deserializedVariants;
      } else {
        const deserializedVariants = deserializeSingleProductVariants(productsData);
        return deserializedVariants;
      }
    } catch (e) {
      Logger.error(e);
    }
  } else {
    Logger.error(result.fail());
    throw result.fail();
  }
}

