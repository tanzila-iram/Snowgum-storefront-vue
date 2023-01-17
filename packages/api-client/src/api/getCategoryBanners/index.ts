import { Logger } from '@vue-storefront/core';
import { ApiContext } from '../../types';
import axios from 'axios';
export default async function getCategoryBanners({ client, config }: ApiContext,) {
  
  // const result = await client.taxons.list({ include:'image', fields:{taxon:'name,permalink,children,parent,is_root,featured,image'} });
// const url = config.backendUrl.concat('/api/v2/storefront/taxons?include=image&fields=taxons:{name,permalink,children,parent,is_root,featured,image}');
const url =config.backendUrl.concat('/api/v2/storefront/taxons?include=image&filter[roots]=true');
const data ={ include:'image', fields:{taxon:'name,permalink,children,parent,is_root,featured,image'} }


// const response = await axios.get(url);

// return returnResponse(response)

return new Promise(async (resolve, reject)=>{
  try{
 let response = await axios.get(url);
 return resolve(response.data);
}catch(err){
  return reject(err); 
}
});
// return result;

  // if (result.isSuccess()) {
  //   try {
  //     const data = result.success().data;
  //     const categories = deserializeCategoryBanners(data);

  //     return {
  //       root: categories
  //     };
  //   } catch (e) {
  //     Logger.error(e);
  //     throw e;
  //   }
  // } else {
  //   Logger.error(result.fail());
  //   throw result.fail();
  // }
  
}

