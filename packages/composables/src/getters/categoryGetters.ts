import { CategoryGetters, AgnosticCategoryTree, AgnosticBreadcrumb } from '@vue-storefront/core';
import { Category } from '@vue-storefront/spree-api/src/types';

export const getCategoryTree = (categories: any): AgnosticCategoryTree => {
  const { root, current } = categories;
  if(root && current){
  // const itemToTree = (category: Category) => ({
    //   label: category.name,
    //   slug: category.slug,
    //   items: category?.items?.map(itemToTree),
  //   // isCurrent: category.id === current.id
  //   isCurrent: category?.id === current?.id || false
  // });



  const categoryTree = root.filter((el)=>{if(!el.parent){return {...el,isCurrent:el?.id === current?.id || false}}})
   categoryTree.forEach((el)=>{el.isCurrent = (el?.id === current?.id || el?.items.find(ele=>ele.id === current?.id))?true : false})
  return categoryTree;
  }
};

export const getCategoryBreadcrumbs = (category: Category): AgnosticBreadcrumb[] => {
  if(category){
  const breadcrumbs = [{ text: 'Home', link: '/' }];

  const buildBreadcrumbs = (category) => {
    if (category?.parent) buildBreadcrumbs(category.parent);

    breadcrumbs.push({
      text: category.name,
      link: `/t/${category.slug}`
    });
  };
  buildBreadcrumbs(category);

  return breadcrumbs;
}
return [];
};

const categoryGetters: CategoryGetters<Category> = {
  getTree: getCategoryTree,
  getBreadcrumbs: getCategoryBreadcrumbs
};

export default categoryGetters;
