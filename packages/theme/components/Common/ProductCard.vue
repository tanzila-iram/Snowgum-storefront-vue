<template>
    <div class="pro-card" key="key">
      <NuxtLink v-bind:to="link">
        <div class="pro-img">
          <img v-bind:src="imageURL() || '~/assets/images/placeholder-1.jpg'" />
          <!-- <img v-bind:src="'https://snowgum.com.au/spree/products/2966/small/MALIA_Rose_P01.png?1653456517' || '~/assets/images/placeholder-1.jpg'" /> -->
        </div>
        <div class="pro-name">
          <h5>{{title}}</h5>
        </div>
        <div class="pro-price" @click="imageURL(img)">
          <p class="sale-price"> {{salePrice && `SALE ${salePrice}`}}</p>
          <p class="normal-price">RRP {{price}}</p>
          <p class="club-price">{{clubPrice && `Club Price ${clubPrice}`}}</p>
        </div>
      </NuxtLink>
    </div>
</template>
<script>
export default {
    name:"ProductCard",
    props:[
        "title",
        "image",
        "salePrice",
        "clubPrice",
        "price",
        "link",
        "data",
        "onClick"],
    methods:{
        checkData(){
          console.log({image:this.image})
            // console.log({title:this.title,image:this.image, price:this.salePrice,cprice:this.clubPrice, price:this.price, link:this.link,data:this.data })
        },

        imageURL(){

          // console.log(this.image.toString().split("/").splice(1,0))
          let imageLink= this.image?.split("/") || []
          let arr=[]
          for(let i=0;i<imageLink.length;i++){
            if(imageLink[i]!=='undefined'){
              arr.push(imageLink[i])
            }
          }
          let finalURL= "http://spree.snowgum-nuxtjs.s2.ths.agency/"+arr.join("/")
          return finalURL
        }
    }
}
</script>
<style lang="scss" scoped>
  .pro-card {
    width: 100%;
    display: inline-block;
    padding: 15px;
    max-width: 300px;
    font-family: var(--font-family--secondary);
    a{
      width: 100%;
      display: inline-block;
    }
    .pro-img {
      width: 100%;
      display: inline-block;
      border: 1px solid #E3E3E3;
      padding: 6px;
      text-align: center;
      img {
        width: 100%;
        float: left;
        height: 100%;
        min-height: 250px;
        max-height: 250px;
        object-fit: cover;
      }
    }
    .pro-name {
      width: 100%;
      display: inline-block;
      h5 {
        font-weight: 700;
        font-size: 16px;
        line-height: normal;
        color: #3F3F3F;
        margin: 4px 0 10px;
      }
    }
    .pro-price {
      width: 100%;
      display: inline-block;
      p {
        margin: 0 0 4px;
        color: #7D7D7D;
        font-size: 16px;
      }
      .sale-price{
        color: #215D90;
        font-weight: 700;
        text-transform: uppercase;
      }
      .club-price{
        color: #F0632B;
        font-weight: 700;
        margin-top: 4px;
      }
    }
  }
</style>