export const getCategoryBanners = (data:any)=>{

let newData = (data||[]).map(item=>{return {...item,attributes:{...item.attributes,original_url:`https://admin.snowgum-uat.oz.to${item.attributes.original_url}`}}})

return newData;
}

const cartGetters = {
    getCategoryBanners
  };
  
export default cartGetters;