<template>
  <div class="sf-gallery">
    <CoolLightBox 
      :items="items" 
      :index="index"  
      @close="index = null"
      >
    </CoolLightBox>
    <div class="sf-gallery__stage">
      <div ref="glide" class="glide">
        <div class="glide__track" data-glide-el="track">
          <ul class="glide__slides images-wrapper">
          <li
            class="glide__slide image_zoom"
            v-for="(image, imageIndex) in items"
            :key="imageIndex"
          >
              <SfImage
                ref="sfGalleryBigImage"
                class="sf-gallery__big-image"
                :class="{ 'sf-gallery__big-image--has-zoom': enableZoom }"
                :src="checkMobile() == true ? image : image"
                alt="gallery"
                :width="imageWidth"
                :height="imageHeight"
                @click="index = imageIndex"
              />
            </li>
          </ul>
        </div>
      </div>
      <transition name="sf-fade">
        <div
          v-if="outsideZoom && pictureSelected"
          ref="outSide"
          :style="{ width: `${imageWidth}px`, height: `${imageHeight}px` }"
        >
          <SfImage
            ref="imgZoom"
            class="sf-gallery__zoom"
            :src="pictureSelectedUrl"
            :width="imageWidth"
            :height="imageHeight"
            :lazy="false"
            :alt="pictureSelected.alt"
          />
        </div>
      </transition>
    </div>
    <div class="sf-gallery__thumbs">
      <div v-if="thumbs_arrow == true" class="thumbs__arrow arrow_up" id="arrow_up" @click="preview()"></div>
      <div class="sf-gallery__thumbs__inner" id="gallery__thumbs__inner">
        <slot name="thumbs" v-bind="{ images, active: activeIndex, go }">
          <SfButton
            v-for="(image, index) in images"
            :key="'img-' + index"
            :id="'img-' + index"
            class="sf-button--pure sf-gallery__item"
            :class="{ 'sf-gallery__item--selected': index === activeIndex }"
            @click="go(index)"
          >&nbsp;
            <SfImage
              class="sf-gallery__thumb"
              :src="image.mobile.url"
              :alt="image.alt"
              :width="thumbWidth"
              :height="thumbHeight"
            />
          </SfButton>
        </slot>
      </div>
      <div v-if="thumbs_arrow == true" class="thumbs__arrow arrow_down"  id="arrow_down" @click="next()"></div>
    </div>
      
  </div>
</template>
<script>
import Glide from '@glidejs/glide';
import { SfImage, SfButton } from '@storefront-ui/vue';
import CoolLightBox from 'vue-cool-lightbox'
import 'vue-cool-lightbox/dist/vue-cool-lightbox.min.css'
import {
  mapMobileObserver,
  unMapMobileObserver,
} from '@storefront-ui/vue/src/utilities/mobile-observer.js';

import { computed, onBeforeUnmount, onMounted } from '@nuxtjs/composition-api';

export default {
  name: 'SfGallery',
  components: {
    SfImage,
    SfButton,
    CoolLightBox,
  },
  props: {
    /**
     * Images list
     */

    images: {
      type: Array,
      default: () => [],
    },
    /**
     * Images width, without unit
     */
    imageWidth: {
      type: [Number, String],
      default: 422,
    },
    /**
     * Images height, without unit
     */
    imageHeight: {
      type: [Number, String],
      default: 664,
    },
    /**
     * Thumb width, without unit
     */
    thumbWidth: {
      type: [Number, String],
      default: 160,
    },
    /**
     * Thumb height, without unit
     */
    thumbHeight: {
      type: [Number, String],
      default: 160,
    },
    /**
     * Initial image number (starting from 1)
     */
    current: {
      type: Number,
      default: 1,
    },
    /**
     * Glide slider options (https://glidejs.com/docs/options/)
     */
    sliderOptions: {
      type: Object,
      default() {
        return {
          type: 'slider',
          autoplay: false,
          rewind: false,
          gap: 0,
        };
      },
    },
    /**
     * Image zoom inside or overlap the stage
     */
    outsideZoom: {
      type: Boolean,
      default: false,
    },
    /**
     * Toogle for image zoom or overlap the stage
     */
    enableZoom: {
      type: Boolean,
      default: false,
    },
    items:{
      type: Array,
      default: () => [],
    }
  },
  data() {
    return {
      positionStatic: {},
      eventHover: {},
      pictureSelected: { alt: '' },
      glide: null,
      activeIndex: this.current - 1,
      style: '',
      thumbs_arrow: false,
      index: null
    };
  },
  computed: {
    checkisMobile() {
      return computed(mapMobileObserver().isMobile);
    },
    mapPictures() {
      // map images to handle picture tags with SfImage
      return this.images.map(({ desktop, big }) => ({
        mobile: desktop,
        desktop: big,
      }));
    },
    updatedSliderOptions() {
      return { ...this.sliderOptions, startAt: this.activeIndex };
    },
    pictureSelectedUrl() {
      const { zoom, big, desktop } = this.pictureSelected;
      const definedPicture = zoom || big || desktop;
      return definedPicture ? definedPicture.url : '';
    },

    
  },
  mounted() {
    this.$nextTick(() => {
      // handle slider with swipe and transitions with Glide.js
      // https://glidejs.com/docs/
      if (this.images.length < 1) return;
      const glide = new Glide(this.$refs.glide, this.updatedSliderOptions);
      glide.on('run', () => {
        this.go(glide.index);
      });
      glide.mount();
      this.glide = glide;
    });
    window.addEventListener('resize', this.showThumbArrow);
    this.showThumbArrow();
  },
  beforeDestroy() {
    if (this.glide) {
      this.glide.destroy();
    }
    window.addEventListener('resize', this.showThumbArrow);
  },

  methods: {
    showThumbArrow() {
      var showThumbValue = this.thumbs_arrow;
      var isMobile = this.checkisMobile;
      var imageLength = this.images.length;
      if (isMobile.value == false) {
        if (imageLength >= 4) {
          showThumbValue = true;
        } else {
          showThumbValue = false;
        }
      } else {
        let jQuery = require('jquery');
        var windowWidth = jQuery('html').width();
        if (windowWidth <= 320 && imageLength >= 2) {
          showThumbValue = true;
        } else if (windowWidth <= 480 && imageLength >= 3) {
          showThumbValue = true;
        } else if (windowWidth <= 680 && imageLength >= 4) {
          showThumbValue = true;
        } else if (windowWidth <= 850 && imageLength >= 6) {
          showThumbValue = true;
        } else if (
          (windowWidth <= 985 || windowWidth >= 985) &&
          imageLength >= 7
        ) {
          showThumbValue = true;
        } else {
          showThumbValue = false;
        }
      }
      this.thumbs_arrow = showThumbValue;
    },
    checkMobile() {
      var isMobile = this.checkisMobile;
      return isMobile.value;
    },
    positionObject(index) {
      if (this.$refs.sfGalleryBigImage) {
        if (this.outsideZoom) {
          return this.$refs.glide.getBoundingClientRect();
        } else {
          return this.$refs.sfGalleryBigImage[
            index
          ].$el.getBoundingClientRect();
        }
      }
      return '';
    },
    go(index) {
      if (!this.glide) return;
      this.activeIndex = index;
      /**
       * Event for current image change (`v-model`)
       * @type {Event}
       */
      this.$emit('click', index + 1);
      if (this.glide) {
        this.glide.go(`=${index}`);
      }
    },
    next() {      
      this.activeIndex = (this.activeIndex < (this.images.length-1))? this.activeIndex+1 : 0;
      this.go(this.activeIndex);
      if(this.checkisMobile.value){
        let sildeElement = document.getElementById(`img-${this.activeIndex}`)?.offsetWidth;
        if(this.activeIndex==0){ 
          document.getElementById('gallery__thumbs__inner').scrollLeft = 10;
        }else{
          document.getElementById('gallery__thumbs__inner').scrollLeft += sildeElement;
        }     
      }else{
        let sildeElement = document.getElementById(`img-${this.activeIndex}`)?.offsetTop;
        document.getElementById('gallery__thumbs__inner').scrollTop = sildeElement - 10;
      }
    },
    preview() {
      this.activeIndex = (this.activeIndex == 0)? (this.images.length-1) : this.activeIndex-1; 
      this.go(this.activeIndex);
      if(this.checkisMobile.value){
        let sildeElement = document.getElementById(`img-${this.activeIndex}`)?.offsetWidth;
        if(this.activeIndex == this.images.length-1){
          document.getElementById('gallery__thumbs__inner').scrollLeft += sildeElement*this.images.length;
        }else{        
          document.getElementById('gallery__thumbs__inner').scrollLeft -= sildeElement;
        }
      }
      else{
        let sildeElement = document.getElementById(`img-${this.activeIndex}`)?.offsetTop;
        document.getElementById('gallery__thumbs__inner').scrollTop = sildeElement;
      }
    },

    startZoom(picture) {
      if (this.enableZoom) {
        this.pictureSelected = picture;
      }
    },
    moveZoom($event, index) {
      if (this.enableZoom) {
        this.eventHover = $event;
        if (this.outsideZoom) {
          this.positionStatic = this.positionObject(index);
          this.$refs.imgZoom.$el.children[0].style.cssText =
            'top: 0; transform: scale(2);';
          this.$refs.imgZoom.$el.children[0].style.transformOrigin = `${
            $event.clientX - this.positionStatic.x
          }px ${$event.clientY - this.positionStatic.y}px`;
        } else {
          this.positionStatic = this.positionObject(index);
          this.$refs.sfGalleryBigImage[index].$el.children[0].style.cssText =
            'top: 0; transform: scale(2);';
          this.$refs.sfGalleryBigImage[
            index
          ].$el.children[0].style.transformOrigin = `${
            $event.clientX - this.positionStatic.x
          }px ${$event.clientY - this.positionStatic.y}px`;
        }
      }
    },
    removeZoom(index) {
      if (this.enableZoom) {
        this.pictureSelected = '';
        if (this.outsideZoom) return;
        this.$refs.sfGalleryBigImage[index].$el.children[0].style.transform =
          'scale(1)';
      }
    },
  },
  
};
</script>
<style lang="scss">
@import '~@storefront-ui/shared/styles/components/molecules/SfGallery.scss';

.image_zoom{
  cursor:pointer;
}
</style>
