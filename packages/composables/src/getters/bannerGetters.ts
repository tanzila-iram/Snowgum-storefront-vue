export const getCategoryBanners = (data:any,url:any)=>{

if(data?.data && data?.data.length){
  let categoryDetails={};
  let categoryData=[]
  // console.log(data," this is data ");
  data.data.forEach(function(obj,i){
    // console.log(i," this is i ",obj ," this is obj")
    if(obj?.attributes && obj?.attributes?.featured &&  obj?.attributes?.featured == true){
      if(obj?.relationships && obj?.relationships?.image && obj?.relationships?.image?.data?.id){
        categoryDetails={};
        categoryDetails['imageId']=obj.relationships.image.data.id;
        categoryDetails['productName']=obj.attributes.name;
        categoryDetails['permalink']=obj.attributes.permalink;
        categoryData.push(categoryDetails);
      }
    }
  })
  // console.log(categoryId," this is category id")
  let newData=[];
  let newobj={};
  if(data?.included && data?.included.length){
    data.included.forEach(function(obj,i){
      for (var j = 0; j < categoryData.length; j++) {
        if (categoryData[j].imageId == obj.id) {
          newobj={};
          newobj=obj;
          newobj['productName']=categoryData[j].productName;
          newobj['permalink']=categoryData[j].permalink;
          newData.push(newobj);
        }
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