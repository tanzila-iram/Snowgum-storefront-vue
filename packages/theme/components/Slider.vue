<template>
  <VueSlickCarousel :arrows="true" :dots="true">
    <div v-for="image in images">
      <img v-bind:src="image" />
    </div>
  </VueSlickCarousel>
</template>
<script>
  import VueSlickCarousel from 'vue-slick-carousel'
  import 'vue-slick-carousel/dist/vue-slick-carousel.css'
  import 'vue-slick-carousel/dist/vue-slick-carousel-theme.css'
export default {
    name:"Slider",
    props:{
      images:Array,
    },
    components:{VueSlickCarousel},
  methods:{
    consoles() {
      console.log(this.images,"images here")
    }
  }
  };

</script>
<style lang="scss" scoped>
    .cus-categories{
  background-color: #f8b59a;
  width: 100%;
  display: flex;
  flex-direction: column;
  margin: 70px 0;
  .cus-cat-inner {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    .cat-inner {
      flex: 1;
      text-align: center;
      min-height: 250px;
      display: flex;
      align-items: center;
      justify-content: center;
      img {
        width: 100%;
      }
      button{
        background-color: #d9d9d9;
        color: #000000;
        text-transform: capitalize;
        &:hover, &:active{
          background-color: #d9d9d9;
          --button-background: #d9d9d9;
          text-decoration: none;
        }
      }
    }    
  }
}
</style>