import { Logger } from '@vue-storefront/core';
import { ApiContext, Category, CategorySearchResult, GetCategoryParams } from '../../types';
import { deserializeCategories } from '../serializers/category';

const findCategory = (categories: Category[], slug: string) => categories.find(e => e.slug === slug);

export default async function getCategory({ client }: ApiContext, { categorySlug,disableFilterNav }: GetCategoryParams): Promise<CategorySearchResult> {
  let result;
  if(disableFilterNav == true){
    result= await client.taxons.list({ fields: { taxon: 'name,meta_title,meta_description,meta_keywords,permalink,children,parent,is_root,left,children.left' }, per_page: 500 });
  }else{
    result= await client.taxons.list({ fields: { taxon: 'name,meta_title,meta_description,meta_keywords,permalink,children,parent,is_root,left,children.left' }, per_page: 500,filter:{nav_menu:"true"} });
  }

  if (result.isSuccess()) {
    try {
      const data = result.success().data;
      const categories = deserializeCategories(data);

      return {
        root: categories,
        current: findCategory(categories, categorySlug)
      };
    } catch (e) {
      Logger.error(e);
      throw e;
    }
  } else {
    Logger.error(result.fail());
    throw result.fail();
  }
}
