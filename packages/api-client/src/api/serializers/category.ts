
const findParent = (taxon, apiTaxons) => {
  if (taxon.attributes.is_root) {
    return undefined;
  }

  const parentRelationship = taxon.relationships.parent;
  if(!parentRelationship){
    return {};
  }
  const parentId = parentRelationship.data.id;
  if(!parentId){
    return {};
  }
  const parent = apiTaxons.find(taxon => taxon.id === parentId);
  if(!parent){
    return {};
  }

  return {
    id: parent.id,
    name: parent.attributes.name,
    meta_title: parent.attributes.meta_title,
    meta_description: parent.attributes.meta_description,
    meta_keywords: parent.attributes.meta_keywords,
    slug: parent.attributes.permalink,
    hide_from_nav: parent.attributes.hide_from_nav,
    taxonomy_position: parent.attributes.taxonomy_position,
    parent: findParent(parent, apiTaxons),
    left: parent.attributes.left,
  };
};

const findItems = (taxon, apiTaxons) => {
  if (taxon.attributes.is_leaf) return [];

  const taxonIds = taxon.relationships.children.data.map(child => child.id);
  const items = apiTaxons.filter(taxon => taxonIds.includes(taxon.id));

  return items.map(item => ({
    id: item.id,
    name: item.attributes.name,
    meta_title: item.attributes.meta_title,
    meta_description: item.attributes.meta_description,
    meta_keywords: item.attributes.meta_keywords,
    slug: item.attributes.permalink,
    left: item.attributes.left,
    hide_from_nav: item.attributes.hide_from_nav,
    taxonomy_position: item.attributes.taxonomy_position,
    items: findItems(item, apiTaxons),
    parent: findParent(item, apiTaxons)
  }));
};

export const deserializeCategories = (apiTaxons) =>
  apiTaxons.map(taxon => ({
    id: taxon.id,
    name: taxon.attributes.name,
    meta_title: taxon.attributes.meta_title,
    meta_description: taxon.attributes.meta_description,
    meta_keywords: taxon.attributes.meta_keywords,
    hide_from_nav: taxon.attributes.hide_from_nav,
    taxonomy_position: taxon.attributes.taxonomy_position,
    slug: taxon.attributes.permalink,
    items: findItems(taxon, apiTaxons),
    left: taxon.attributes.left,
    parent: findParent(taxon, apiTaxons)
  }));
