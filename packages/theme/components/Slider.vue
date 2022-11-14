<template>
  <!-- :arrows="true"
  :dots="false"
  :autoplay="true" -->
  <VueSlickCarousel v-bind="config">
    <slot></slot>
    <!-- <div v-for="(image, i) in images" :key="i">
      <img v-bind:src="image" />
    </div> -->
    <template #prevArrow="arrowOption">
      <div class="custom-arrow">
        <img src="../assets/images/arrow-left.png" />
      </div>
    </template>
    <template #nextArrow="arrowOption">
      <div class="custom-arrow">
        <img src="../assets/images/arrow-right.png" />
      </div>
    </template>
  </VueSlickCarousel>
</template>
<script>
import VueSlickCarousel from 'vue-slick-carousel';
import 'vue-slick-carousel/dist/vue-slick-carousel.css';
import 'vue-slick-carousel/dist/vue-slick-carousel-theme.css';
export default {
  name: 'Slider',
  props: ['settings'],
  components: { VueSlickCarousel },
  computed: {
    config() {
      return { arrow: true, dots: false, autoplay: true, ...this.settings };
    }
  }
};
</script>
<style lang="scss" scoped>
.slick-slide {
  img {
    width: 100%;
  }
}
.slick-slider {
  .slick-prev {
    left: 10px;
  }
  .slick-next {
    right: 10px;
  }
  .slick-prev,
  .slick-next {
    z-index: 1;
    font-size: 0;
    line-height: 0;
    position: absolute;
    top: 50%;
    display: block;
    width: 20px;
    height: 20px;
    padding: 0;
    -ms-transform: translateY(-50%);
    -webkit-transform: translateY(-50%);
    -moz-transform: translateY(-50%);
    -o-transform: translateY(-50%);
    transform: translateY(-50%);
    cursor: pointer;
    border: none;
    &:before {
      content: none;
    }
  }
}
.cus-products-container {
  .slick-slider{
    .slick-prev {
      left: -20px;
    }
    .slick-next {
      right: -20px;
    }
    img{
      background: #f0652b;
    }
  }
}

@media (max-width: 1290px) {
  .cus-products-container {
    .slick-slider{
      .slick-prev {
        left: 0;
      }
      .slick-next {
        right: 0;
      }
    }
  }
}
@media (max-width: 420px) {
  .cus-products-container {
    .slick-slider{
      .slick-next {
        right: 4px;
      }
    }
  }
}
</style>
