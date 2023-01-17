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
      <Slider v-if="heroes.length > 0">
        <div v-for="(hero, i) in heroes" :key="i">
          <img v-bind:src="hero" />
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
        <div v-if="loading">
          <Skeleton :loading="loading" height="300px" width="25%" :count="4" />
        </div>
        <div v-else>
          <Slider :settings="settings" v-if="products.length > 0">
            <div v-for="(product, i) in products" :key="i">
              <ProductCard
                :data="product"
                :title="productGetters.getName(product)"
                :image="productGetters.getCoverImage(product)"
                :price="
                  $n(productGetters.getPrice(product).regular, 'currency')
                "
                :clubPrice="product.member_price"
                :link="
                  localePath(
                    `/p/${productGetters.getId(
                      product
                    )}/${productGetters.getSlug(product)}`
                  )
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
      <div class="cus-cat-inner">
        <div class="cat-half">
          <div class="cat-inner">
            <NuxtLink to="/c/womens">
              <button
                class="sf-button"
                :aria-disabled="false"
                :link="null"
                type="button"
                aria-label="button"
              >
                Shop Womens
              </button>
            </NuxtLink>
          </div>
          <div class="cat-slider-sec">
            <Slider v-if="imagess.length > 0">
              <div v-for="(image, i) in imagess" :key="i">
                <img v-bind:src="image.attributes.original_url" /></div
            ></Slider>
          </div>
        </div>
        <div class="cat-half">
          <div class="cat-inner">
            <NuxtLink to="/c/mens">
              <button
                class="sf-button"
                :aria-disabled="false"
                :link="null"
                type="button"
                aria-label="button"
              >
                Shop Mens
              </button>
            </NuxtLink>
          </div>
          <div class="cat-slider-sec">
            <Slider v-if="imagess.length > 0">
              <div v-for="(image, i) in imagess" :key="i">
                <img v-bind:src="image.attributes.original_url" />
              </div>
            </Slider>
          </div>
        </div>
      </div>
      <!-- <div class="cus-cat-sliders">
        
        
      </div> -->

      <!-- <div class="cus-cat-inner">
        <div class="cat-inner">
          <img src="/catbanner/banner-cat-01.jpg" />
        </div>
        <div class="cat-inner">
          <img src="/catbanner/banner-cat-02.jpg" />
        </div>
      </div> -->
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
          <!-- <h2 class="sf-heading__title h2">Sale items</h2> -->
          <!-- <nuxt-link
            :to="localePath('/c/categories/women')"
            class="smartphone-only"
          >
            {{ $t('pages.home.see_all') }}
          </nuxt-link> -->
        </div>
      </LazyHydrate>

      <LazyHydrate when-visible class="slider-skeleton">
        <div v-if="loading">
          <Skeleton :loading="loading" height="300px" width="25%" :count="4" />
        </div>
        <div v-else>
          <Slider :settings="settings" v-if="products.length > 0">
            <div v-for="(product, i) in products" :key="i">
              <ProductCard
                :data="product"
                :title="productGetters.getName(product)"
                :image="productGetters.getCoverImage(product)"
                :price="
                  $n(productGetters.getPrice(product).regular, 'currency')
                "
                :clubPrice="product.member_price"
                :link="
                  localePath(
                    `/p/${productGetters.getId(
                      product
                    )}/${productGetters.getSlug(product)}`
                  )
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
  SfButton
} from '@storefront-ui/vue';
import { computed, onMounted, useContext,ref } from '@nuxtjs/composition-api';
import {
  useFacet,
  facetGetters,
  productGetters,
  useUser,
  useWishlist,
  wishlistGetters,
  useBanners,
  useCategoryBanners,
  bannerGetters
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
    'stale-when-revalidate': 5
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
    Skeleton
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
              slidesToScroll: 3
            }
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,
              initialSlide: 2
            }
          },
          {
            breakpoint: 420,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1
            }
          }
        ]
      }
    };
  },
  setup() {
    const { $config } = useContext();
    const { toggleNewsletterModal, toggleLoginModal } = useUiState();
    const { search, loading, result } = useFacet('home');
    const { getImages, banners } = useBanners();
    const { getCategoryImages, categoryBanners } = useCategoryBanners();
    const { isAuthenticated } = useUser();
    const { $spree } = useVSFContext();
    const {
      wishlist,
      addItem: addItemToWishlist,
      isInWishlist,
      removeItem: removeItemFromWishlist
    } = useWishlist();
    const backendUrl=ref("");

    const products = computed(() => facetGetters.getProducts(result.value));
    const isWishlistDisabled = computed(() =>
      wishlistGetters.isWishlistDisabled(wishlist.value)
    );

    onSSR(async () => {
      await getImages();
    });

    onMounted(async ()=>{
      let url = await $spree.api.getBackendUrl();
      backendUrl.value=url;
      await getCategoryImages()
    })
    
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
    // let includedData = computed(()=>categoryBanners?.value?.included)
    
    // const imagess = computed(()=>bannerGetters.getCategoryBanners(includedData?.value))
    const imagess = computed(()=>bannerGetters.getCategoryBanners(categoryBanners?.value,backendUrl.value))
    // const heroes = [
    //   {
    //     // title: 'Colorful summer dresses are already in store',
    //     // subtitle: 'SUMMER COLLECTION 2019',
    //     background: 'transparent',
    //     // image: '/homepage/bannerH.webp'
    //     image: '/homepage/slider-01.jpeg'
    //   },
    //   {
    //     // title: 'Colorful summer dresses are already in store',
    //     // subtitle: 'SUMMER COLLECTION 2019',
    //     background: 'transparent',
    //     // image: '/homepage/bannerA.webp',
    //     image: '/homepage/slider-02.jpeg',
    //     className:
    //       'sf-hero-item--position-bg-top-left sf-hero-item--align-right'
    //   },
    //   {
    //     // title: 'Colorful summer dresses are already in store',
    //     // subtitle: 'SUMMER COLLECTION 2019',
    //     background: 'transparent',
    //     // image: '/homepage/bannerB.webp'
    //     image: '/homepage/slider-03.jpeg'
    //   },
    //   {
    //     // title: 'Colorful summer dresses are already in store',
    //     // subtitle: 'SUMMER COLLECTION 2019',
    //     background: 'transparent',
    //     // image: '/homepage/bannerB.webp'
    //     image: '/homepage/slider-04.jpeg'
    //   }
    // ];

    // const banners = [
    //   {
    //     slot: 'banner-A',
    //     subtitle: '',
    //     title: 'Shop Womens',
    //     description: '',
    //     buttonText: '',
    //     image: {
    //       mobile: $config.theme.home.bannerA.image.mobile,
    //       desktop: $config.theme.home.bannerA.image.desktop
    //     },
    //     class: 'sf-banner--slim desktop-only',
    //     link: $config.theme.home.bannerA.link
    //   },
    //   {
    //     slot: 'banner-B',
    //     subtitle: '',
    //     title: 'Shop Mens',
    //     description: '',
    //     buttonText: '',
    //     image: $config.theme.home.bannerB.image,
    //     class: 'sf-banner--slim banner-central desktop-only',
    //     link: $config.theme.home.bannerB.link
    //   }
    // ];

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

    return {
      toggleNewsletterModal,
      onSubscribe,
      // banners,
      heroes,
      products,
      productGetters,
      isInWishlist,
      handleWishlistClick,
      isWishlistDisabled,
      loading,
      imagess
    };
  }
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
    .cat-half {
      flex: 1;
      width: 50%;
      .cat-inner {
        text-align: center;
        min-height: 250px;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: #f8b59a;
        button {
          background-color: #d9d9d9;
          color: #000000;
          text-transform: capitalize;
          border-radius: 5px;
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
          min-height: 180px;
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
          min-height: 150px;
        }
      }
    }
  }
}
</style>
