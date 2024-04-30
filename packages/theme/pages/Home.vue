<template>
  <div id="home">
    <LazyHydrate when-idle>
      <!-- <SfHero class="hero">
        <SfHeroItem
          v-for="(hero, i) in heroes"
          :key="i"
          :title="hero.title"
          :subtitle="hero.subtitle"
          :background="hero.background"
          :image="hero.image"
          :class="hero.className"
        />
      </SfHero> -->
      <Slider v-if="sliderImages.length > 0">
        <div v-for="(hero, i) in sliderImages" :key="i">
          <a :href="(hero.link_url !== null ? hero.link_url : 'javascript:void(0)')" target="_blank">
            <img v-bind:src="hero.image" />
          </a>
        </div>
      </Slider>
    </LazyHydrate>

    <div class="cus-products-container">
      <LazyHydrate when-visible>
        <div class="similar-products">
          <SfHeading
            :title="$t('pages.home.similar_products_heading')"
            :level="2"
          />
          <!-- <h2 class="sf-heading__title h2">New In</h2> -->
          <!-- <nuxt-link
            :to="localePath('/c/categories/women')"
            class="smartphone-only"
          >
            {{ $t('pages.home.see_all') }}
          </nuxt-link> -->
        </div>
      </LazyHydrate>

      <LazyHydrate when-visible class="slider-skeleton">
        <div v-if="promotionLoading">
          <Skeleton
            :loading="promotionLoading"
            height="300px"
            width="25%"
            :count="4"
          />
        </div>
        <div v-else>
          <Slider :settings="settings" v-if="promotionProducts.length > 0">
            <div v-for="(product, i) in promotionProducts" :key="i">
              <ProductCard
                :data="product"
                :title="productGetters.getName(product)"
                :image="productGetters.getCoverImage(product)"
                :price="
                  $n(productGetters.getPrice(product).regular, 'currency')
                "
                :clubPrice="product.member_price"
                :link="
                  localePath(`/products/${productGetters.getSlug(product)}`)
                "
              />
            </div>
          </Slider>
          <div v-else class="no-productsfound">
            <p>No products found</p>
          </div>
        </div>
        <!-- <SfCarousel
          class="carousel"
          :settings="{
            peek: 16,
            breakpoints: { 1023: { peek: 0, perView: 2 } }
          }"
        >
          <template #prev="{go}">
            <SfArrow
              :aria-label="$t('pages.home.aria_label_carousel_arrow_prev')"
              class="sf-arrow--left sf-arrow--long"
              @click="go('prev')"
            />
          </template>
          <template #next="{go}">
            <SfArrow
              :aria-label="$t('pages.home.aria_label_carousel_arrow_next')"
              class="sf-arrow--right sf-arrow--long"
              @click="go('next')"
            />
          </template>
          <SfCarouselItem
            class="carousel__item"
            v-for="(product, i) in products"
            :key="i"
          >
            <ProductCard
              :data="product"
              :title="productGetters.getName(product)"
              :image="productGetters.getCoverImage(product)"
              :price="$n(productGetters.getPrice(product).regular, 'currency')"
              :link="
                localePath(
                  `/p/${productGetters.getId(product)}/${productGetters.getSlug(
                    product
                  )}`
                )
              "
            />
             <SfProductCard
              :title="productGetters.getName(product)"
              :image="productGetters.getCoverImage(product)"
              :regular-price="$n(productGetters.getPrice(product).regular, 'currency')"
              :max-rating="0"
              :show-add-to-cart-button="false"
              :is-in-wishlist="isInWishlist({ product })"
              :link="localePath(`/p/${productGetters.getId(product)}/${productGetters.getSlug(product)}`)"
              :wishlist-icon="isWishlistDisabled ? false : undefined"
              class="carousel__item__product"
              @click:wishlist="handleWishlistClick(product)"
            />
          </SfCarouselItem>
        </SfCarousel> -->
      </LazyHydrate>
    </div>

    <!--<LazyHydrate when-visible>
      <SfBannerGrid :banner-grid="1" class="banner-grid">
        <template v-for="item in banners" v-slot:[item.slot]>
          <SfBanner
            :key="item.slot"
            :title="item.title"
            :subtitle="item.subtitle"
            :description="item.description"
            :button-text="item.buttonText"
            :link="localePath(item.link)"
            :image="item.image"
            :class="item.class"
          />
        </template>
      </SfBannerGrid>
    </LazyHydrate>-->

    <div class="cus-categories">
      <div class="cus-cat-inner" v-if="imagess.length > 0">
        <div class="cat-half" v-for="(image, i) in imagess" :key="i">
          <div class="cat-inner">
            <NuxtLink :to="localePath(`/t/${image.permalink}`)">
              <img v-bind:src="image.attributes.original_url" />
              <button
                class="sf-button"
                :aria-disabled="false"
                :link="null"
                type="button"
                aria-label="button"
              >
                {{ image.productName ? 'Shop ' + image.productName : '' }}
              </button>
            </NuxtLink>
          </div>
          <!-- <div class="cat-slider-sec">
            <Slider v-if="imagess.length > 0">
              <div v-for="(image, i) in imagess" :key="i">
                <img v-bind:src="image.attributes.original_url" /></div
            ></Slider>
          </div> -->
        </div>
      </div>
    </div>

    <!--<LazyHydrate when-visible>
      <SfCallToAction
        :title="$t('pages.home.cta_subscribe_title')"
        :button-text="$t('pages.home.cta_subscribe_button_label')"
        :description="$t('pages.home.cta_subscribe_description')"
        image="/homepage/newsletter.webp"
        class="call-to-action"
      >
        <template #button>
          <SfButton
            class="sf-call-to-action__button"
            data-testid="cta-button"
            @click="toggleNewsletterModal"
          >
            {{ $t('pages.home.cta_subscribe_button_label') }}
          </SfButton>
        </template>
      </SfCallToAction>
    </LazyHydrate>-->

    <!--<LazyHydrate when-visible>
      <NewsletterModal @email-submitted="onSubscribe" />
    </LazyHydrate>-->

    <!--<LazyHydrate when-visible>
      <InstagramFeed />
    </LazyHydrate>-->

    <div class="cus-products-container">
      <LazyHydrate when-visible>
        <div class="similar-products">
          <SfHeading
            :title="$t('pages.home.sales_products_heading')"
            :level="2"
          />
        </div>
      </LazyHydrate>

      <LazyHydrate when-visible class="slider-skeleton">
        <div v-if="newSaleLoading">
          <Skeleton :loading="newSaleLoading" height="300px" width="25%" :count="4" />
        </div>
        <div v-else>
          <Slider :settings="settings" v-if="newSaleProducts.length > 0">
            <div v-for="(product, i) in newSaleProducts" :key="i">
              <ProductCard
                :data="product"
                :title="productGetters.getName(product)"
                :image="productGetters.getCoverImage(product)"
                :price="
                  $n(productGetters.getPrice(product).regular, 'currency')
                "
                :clubPrice="product.member_price"
                :link="
                  localePath(`/products/${productGetters.getSlug(product)}`)
                "
              />
            </div>
          </Slider>
          <div v-else class="no-productsfound">
            <p>No Products Found</p>
          </div>
        </div>
        <!-- <SfCarousel
          class="carousel"
          :settings="{
            peek: 16,
            breakpoints: { 1023: { peek: 0, perView: 2 } }
          }"
        >
          <template #prev="{go}">
            <SfArrow
              :aria-label="$t('pages.home.aria_label_carousel_arrow_prev')"
              class="sf-arrow--left sf-arrow--long"
              @click="go('prev')"
            />
          </template>
          <template #next="{go}">
            <SfArrow
              :aria-label="$t('pages.home.aria_label_carousel_arrow_next')"
              class="sf-arrow--right sf-arrow--long"
              @click="go('next')"
            />
          </template>
          <SfCarouselItem
            class="carousel__item"
            v-for="(product, i) in products"
            :key="i"
          >
            <ProductCard
              :data="product"
              :title="productGetters.getName(product)"
              :image="productGetters.getCoverImage(product)"
              :price="$n(productGetters.getPrice(product).regular, 'currency')"
              :link="
                localePath(
                  `/p/${productGetters.getId(product)}/${productGetters.getSlug(
                    product
                  )}`
                )
              "
            />
             <SfProductCard
              :title="productGetters.getName(product)"
              :image="productGetters.getCoverImage(product)"
              :regular-price="$n(productGetters.getPrice(product).regular, 'currency')"
              :max-rating="0"
              :show-add-to-cart-button="false"
              :is-in-wishlist="isInWishlist({ product })"
              :link="localePath(`/p/${productGetters.getId(product)}/${productGetters.getSlug(product)}`)"
              :wishlist-icon="isWishlistDisabled ? false : undefined"
              class="carousel__item__product"
              @click:wishlist="handleWishlistClick(product)"
            />
          </SfCarouselItem>
        </SfCarousel> -->
      </LazyHydrate>
    </div>
  </div>
</template>
<script>
import {
  SfHero,
  SfBanner,
  SfCallToAction,
  SfSection,
  SfCarousel,
  SfProductCard,
  SfImage,
  SfBannerGrid,
  SfHeading,
  SfArrow,
  SfButton,
} from '@storefront-ui/vue';
import {
  computed,
  onMounted,
  useContext,
  ref,
  watch,
} from '@nuxtjs/composition-api';
import {
  useFacet,
  facetGetters,
  productGetters,
  useUser,
  useWishlist,
  wishlistGetters,
  useBanners,
  useCategoryBanners,
  bannerGetters,
} from '@vue-storefront/spree';
import InstagramFeed from '~/components/InstagramFeed.vue';
import NewsletterModal from '~/components/NewsletterModal.vue';
import LazyHydrate from 'vue-lazy-hydration';
import { useUiState } from '../composables';
import cacheControl from './../helpers/cacheControl';
import { image } from 'vee-validate/dist/rules';
import Slider from '~/components/Slider.vue';
import Product from '~/components/Common/ProductCard.vue';
import ProductCard from '~/components/Common/ProductCard.vue';
import { Skeleton } from 'vue-loading-skeleton';
import { onSSR, useVSFContext } from '@vue-storefront/core';

export default {
  name: 'Home',
  middleware: cacheControl({
    'max-age': 60,
    'stale-when-revalidate': 5,
  }),
  components: {
    InstagramFeed,
    SfHero,
    SfBanner,
    SfCallToAction,
    SfSection,
    SfCarousel,
    SfProductCard,
    SfImage,
    SfBannerGrid,
    SfHeading,
    SfArrow,
    SfButton,
    NewsletterModal,
    LazyHydrate,
    Slider,
    ProductCard,
    Skeleton,
  },
  data() {
    return {
      images: ['/catbanner/banner-cat-01.jpg', '/catbanner/banner-cat-02.jpg'],
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: false,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 3,
            },
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,
              initialSlide: 2,
            },
          },
          {
            breakpoint: 420,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
        ],
      },
    };
  },

  mounted() {
    this.handleTrackViewItem();
  },

  setup() {
    const { $config } = useContext();
    const { toggleNewsletterModal, toggleLoginModal } = useUiState();
    const { search: saleSearch, loading, result } = useFacet('home');
    const {
      search: searchPromotion,
      loading: promotionLoading,
      result: promotionResult,
    } = useFacet();

    const {
      search: newSaleSearch,
      loading: newSaleLoading,
      result:  newSaleResult,
    } = useFacet('sale');
    const { getImages, banners } = useBanners();
    const { getCategoryImages, categoryBanners } = useCategoryBanners();
    const { isAuthenticated } = useUser();
    const { $spree } = useVSFContext();
    const {
      wishlist,
      addItem: addItemToWishlist,
      isInWishlist,
      removeItem: removeItemFromWishlist,
    } = useWishlist();
    const backendUrl = ref('');

    const products = computed(() => facetGetters.getProducts(result.value));

    const promotionProducts = computed(() =>
      facetGetters.getProducts(promotionResult.value)
    );

    const newSaleProducts = computed(() =>
      facetGetters.getProducts(newSaleResult.value)
    );

    const isWishlistDisabled = computed(() =>
      wishlistGetters.isWishlistDisabled(wishlist.value)
    );

    onSSR(async () => {
      await getImages();
    });

    onMounted(async () => {
      let url = await $spree.api.getBackendUrl();
      backendUrl.value = url;
      await getCategoryImages();
      await searchPromotion({
        sort:'-updated_at',
        categorySlug: 'new-in',
        categoryShowOnly: ['new-in/new-product','new-in/promoted'],
        itemsPerPage: 20,
      });

      await newSaleSearch({
        sort:'-updated_at',
        categorySlug: 'sale-items'
      });

      await saleSearch({
        sort:'-updated_at',
        categorySlug: 'last-chance-deals'
      });
    });

    let banner = computed(
      () =>
        banners?.value?.included?.filter((el) => !!el.attributes.image) || []
    );
    const heroes = computed(() =>
      (banner?.value || [])?.reduce((acc, cur) => {
        acc.push(cur.attributes.image);
        return acc;
      }, [])
    );

    const sliderImages = computed(() =>
      (banner?.value || [])?.reduce((acc, cur) => {
        acc.push(cur.attributes);
        return acc;
      }, [])
    );
    const imagess = computed(() =>
      bannerGetters.getCategoryBanners(categoryBanners?.value, backendUrl.value)
    );

    const onSubscribe = () => {
      toggleNewsletterModal();
    };

    const handleWishlistClick = async (product) => {
      if (!isAuthenticated.value) {
        toggleLoginModal();
      } else if (!isInWishlist({ product })) {
        await addItemToWishlist({ product });
      } else {
        await removeItemFromWishlist({ product });
      }
    };

    const trackEvent = (eventName, eventData) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...eventData,
      });
    };

    const handleTrackViewItem = async () => {
      trackEvent('pageView', {
          'event': 'pageView',
          'pageTitle': 'Home',  
          'pageURL': window.location.href,
      });
    };

    return {
      toggleNewsletterModal,
      onSubscribe,
      // banners,
      heroes,
      sliderImages,
      products,
      productGetters,
      isInWishlist,
      handleWishlistClick,
      isWishlistDisabled,
      loading,
      imagess,
      promotionLoading,
      promotionProducts,
      newSaleProducts,
      newSaleLoading,
      handleTrackViewItem
    };
  },
};
</script>

<style lang="scss" scoped>
#home {
  box-sizing: border-box;
  padding: 0 var(--spacer-sm);
  @include for-desktop {
    max-width: 100%;
    padding: 0;
    margin: 0 auto;
  }
}

.hero {
  margin: var(--spacer-xl) auto var(--spacer-lg);
  --hero-item-background-position: center;
  &.sf-hero {
    margin-top: 0;
  }
  @include for-desktop {
    margin: var(--spacer-xl) auto var(--spacer-2xl);
  }
  .sf-hero-item {
    &:nth-child(even) {
      --hero-item-background-position: left;
      @include for-mobile {
        --hero-item-background-position: 30%;
        ::v-deep .sf-hero-item__subtitle,
        ::v-deep .sf-hero-item__title {
          text-align: right;
          width: 100%;
          padding-left: var(--spacer-sm);
        }
      }
    }
  }
  ::v-deep .sf-hero__control {
    &--right,
    &--left {
      display: none;
    }
  }
}

.banner-grid {
  --banner-container-width: 50%;
  margin: var(--spacer-xl) 0;
  ::v-deep .sf-link:hover {
    color: var(--c-white);
  }
  @include for-desktop {
    margin: var(--spacer-2xl) 0;
    ::v-deep .sf-link {
      --button-width: auto;
      text-decoration: none;
    }
  }
}

.banner {
  &__tshirt {
    background-position: left;
  }
  &-central {
    @include for-desktop {
      --banner-container-flex: 0 0 70%;
    }
  }
}

.similar-products {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: var(--spacer-2xs);
  margin-bottom: var(--spacer-sm);
  --heading-padding: 0;
  border-bottom: 1px var(--c-light) solid;
  @include for-desktop {
    border-bottom: 0;
    justify-content: center;
    padding-bottom: 0;
    margin-bottom: var(--spacer-xs);
  }
}

.call-to-action {
  background-position: right;
  margin: var(--spacer-xs) 0;
  @include for-desktop {
    margin: var(--spacer-xl) 0 var(--spacer-2xl) 0;
  }
}

.carousel {
  margin: 0 calc(0 - var(--spacer-sm)) 0 0;
  @include for-desktop {
    margin: 0;
  }
  &__item {
    margin: 1.375rem 0 2.5rem 0;
    @include for-desktop {
      margin: var(--spacer-xl) 0 var(--spacer-xl) 0;
    }
    &__product {
      --product-card-add-button-transform: translate3d(0, 30%, 0);
    }
  }
  ::v-deep .sf-arrow--long .sf-arrow--right {
    --arrow-icon-transform: rotate(180deg);
    -webkit-transform-origin: center;
    transform-origin: center;
  }
}

.cus-categories {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin: 70px 0;
  .cus-cat-inner {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    padding: 0 5px;
    .cat-half {
      padding: 5px;
      width: 50%;
      .cat-inner {
        text-align: center;
        // height: 300px;
        // min-height: 300px;
        // max-height: 300px;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        a {
          width: 100%;
          display: inline-block;
          position: relative;
          height: 100%;
          &::before {
            content: '';
            position: absolute;
            left: 0;
            right: 0;
            top: 0;
            bottom: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 1;
          }
          img {
            width: 100%;
            height: 100%;
            // object-fit: cover;
            float: left;
          }
        }
        button {
          background-color: #d9d9d9;
          color: #000000;
          text-transform: capitalize;
          border-radius: 5px;
          position: absolute;
          z-index: 1;
          left: 50%;
          top: 50%;
          -ms-transform: translate(-50%, -50%);
          -webkit-transform: translate(-50%, -50%);
          -moz-transform: translate(-50%, -50%);
          -o-transform: translate(-50%, -50%);
          transform: translate(-50%, -50%);
          &:hover,
          &:active {
            background-color: #d9d9d9;
            --button-background: #d9d9d9;
            text-decoration: none;
          }
        }
      }
      .cat-slider-sec {
        img {
          width: 100%;
        }
      }
    }
  }
}
.sf-carousel {
  .glide__slide {
    margin-top: 10px !important;
    margin-bottom: 10px !important;
  }
}
.sf-carousel__controls {
  button {
    background-color: transparent;
    --icon-color: #000;
    &:hover {
      -button-background: transparent;
      --icon-color: #000;
    }
    &:before {
      content: none;
    }
  }
}
.sf-search-bar {
  button {
    background-color: #7d7d7d;
    padding: 0 7px;
    top: 0;
    bottom: 0;
    svg {
      --icon-color: #fff;
    }
  }
}
.cus-products-container {
  width: 100%;
  padding: 0 20px;
  max-width: 1270px;
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 1023px) {
  .cus-products-container {
    margin-bottom: 40px;
  }
  .cus-categories {
    margin: 0 0 40px 0;
    .cus-cat-inner {
      .cat-half {
        .cat-inner {
          // height: 200px;
          // min-height: 200px;
          // max-height: 200px;
        }
      }
    }
  }
}
@media (max-width: 767px) {
  .cus-categories {
    .cus-cat-inner {
      flex-direction: column;
      .cat-half {
        width: 100%;
        .cat-inner {
          width: 100%;
        }
      }
    }
  }
}
@media (max-width: 480px) {
  .cus-categories {
    .cus-cat-inner {
      .cat-half {
        .cat-inner {
          // height: 150px;
          // min-height: 150px;
          // max-height: 150px;
          button {
            font-size: 14px;
          }
        }
      }
    }
  }
}
</style>
