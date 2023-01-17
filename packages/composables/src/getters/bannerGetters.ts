export const getCategoryBanners = (data:any,url:any)=>{

if(data?.data && data?.data.length){
  let categoryId=[];
  // console.log(data," this is data ");
  data.data.forEach(function(obj,i){
    // console.log(i," this is i ",obj ," this is obj")
    if(obj?.attributes && obj?.attributes?.featured &&  obj?.attributes?.featured == true){
      if(obj?.relationships && obj?.relationships?.image && obj?.relationships?.image?.data?.id){
        categoryId.push(obj.relationships.image.data.id);
      }
    }
  })
  // console.log(categoryId," this is category id")
  let newData=[];
  if(data?.included && data?.included.length){
    data.included.forEach(function(obj,i){
      if(categoryId.includes(obj.id)){
        newData.push(obj);
      }
    })
  }

let returnData = (newData||[]).map(item=>{return {...item,attributes:{...item.attributes,
  original_url:`${url}${item.attributes.original_url}`
}}})

return returnData;

}
return [];
}

const cartGetters = {
    getCategoryBanners
  };
  
export default cartGetters;