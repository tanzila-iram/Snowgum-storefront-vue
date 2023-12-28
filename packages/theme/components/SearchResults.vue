<template>
  <div>
    <SfLoader :loading="loading">
      <SfMegaMenu
        :visible="isSearchOpen"
        :title="$t('components.search_results.search_results')"
        class="search"
      >
        <SfButton class="search-close" @click="$emit('close')">
          <SfIcon color="white" size="18px" icon="cross" />
        </SfButton>
        <transition name="sf-fade" mode="out-in">
          <div
            v-if="products && products.length > 0"
            class="search__wrapper-results"
            key="results"
          >
            <!-- <SfMegaMenuColumn
            :title="$t('components.search_results.categories')"
            class="sf-mega-menu-column--pined-content-on-mobile search__categories"
          >
            <template #title="{title}">
              <SfMenuItem :label="title" @click="megaMenu.changeActive(title)">
                <template #mobile-nav-icon>
                  &#8203;
                </template>
              </SfMenuItem>
            </template>
            <SfList>
              <SfListItem v-for="(category, key) in categories" :key="key">
                <SfMenuItem
                  :label="category.label"
                  :link="localePath(`/c/${category.slug}`)"
                >
                  <template #mobile-nav-icon>
                    &#8203;
                  </template>
                </SfMenuItem>
              </SfListItem>
            </SfList>
          </SfMegaMenuColumn> -->
            <SfMegaMenuColumn
              :title="$t('components.search_results.product_suggestions')"
              class="sf-mega-menu-column--pined-content-on-mobile search__results"
            >
            <p class="search-result-cus">Here are the results for <b>{{term}}</b> in your search.</p>
              <template #title="{title}">
                <SfMenuItem
                  :label="title"
                  class="sf-mega-menu-column__header search__header"
                >
                  <template #mobile-nav-icon>
                    &#8203;
                  </template>
                </SfMenuItem>
              </template>
              <SfScrollable
                class="results--desktop desktop-only"
                show-text=""
                hide-text=""
              >
                <div class="results-listing">
                  <div v-for="(product, index) in products" :key="index" @click="closePopup()">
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
                  <!-- <SfProductCard
                  v-for="(product, index) in products"
                  :key="index"
                  class="result-card"
                  :regular-price="$n(productGetters.getPrice(product).regular, 'currency')"
                  :score-rating="productGetters.getAverageRating(product)"
                  :reviews-count="7"
                  :image="productGetters.getCoverImage(product)"
                  :alt="productGetters.getName(product)"
                  :title="productGetters.getName(product)"
                  :link="localePath(`/p/${productGetters.getId(product)}/${productGetters.getSlug(product)}`)"
                  :is-in-wishlist="isInWishlist({ product })"
                  @click:wishlist="!isInWishlist({ product }) ? addItemToWishlist({ product }) : removeProductFromWishlist(product)"
                /> -->
                </div>
              </SfScrollable>
              <div class="results--mobile smartphone-only">
                <div v-for="(product, index) in products" :key="index"   @click="closePopup()">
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
                <!-- <SfProductCard
                v-for="(product, index) in products"
                :key="index"
                class="result-card"
                :regular-price="$n(productGetters.getPrice(product).regular, 'currency')"
                :score-rating="productGetters.getAverageRating(product)"
                :reviews-count="7"
                :image="productGetters.getCoverImage(product)"
                :alt="productGetters.getName(product)"
                :title="productGetters.getName(product)"
                :link="localePath(`/p/${productGetters.getId(product)}/${productGetters.getSlug(product)}`)"
                :is-in-wishlist="isInWishlist({ product })"
                @click:wishlist="!isInWishlist({ product }) ? addItemToWishlist({ product }) : removeProductFromWishlist(product)"
              /> -->
              </div>
            </SfMegaMenuColumn>
            <div class="action-buttons smartphone-only">
              <SfButton
                class="action-buttons__button color-light"
                @click="$emit('close')"
                >{{ $t('components.search_results.cancel') }}</SfButton
              >
            </div>
          </div>
          <div v-else key="no-results" class="before-results">
            <SfImage
              src="/error/error.svg"
              class="before-results__picture"
              :alt="$t('components.search_results.alt_error')"
              loading="lazy"
            />
            <template v-if="term">
              <p class="before-results__paragraph">
                {{
                  $t(
                    'components.search_results.we_havent_found_any_results_for_given_phrase'
                  )
                }}
                <b>{{term}}.</b>
              </p>
            </template>
            <template v-else>
              <p class="before-results__paragraph">
                {{
                  $t(
                    'components.search_results.you_havent_searched_for_items_yet'
                  )
                }}
              </p>
              <p class="before-results__paragraph">
                {{
                  $t(
                    'components.search_results.lets_start_now_we_will_help_you'
                  )
                }}
              </p>
            </template>
            <SfButton
              class="before-results__button color-secondary smartphone-only"
              @click="$emit('close')"
              >{{ $t('components.search_results.go_back') }}</SfButton
            >
          </div>
        </transition>
      </SfMegaMenu>
    </SfLoader>
  </div>
</template>
<script>
import {
  SfMegaMenu,
  SfList,
  SfBanner,
  // SfProductCard,
  SfScrollable,
  SfMenuItem,
  SfButton,
  SfImage,
  SfLoader,
  SfIcon
} from '@storefront-ui/vue';
import { ref, watch, computed } from '@nuxtjs/composition-api';
import {
  useWishlist,
  wishlistGetters,
  productGetters
} from '@vue-storefront/spree';
import ProductCard from './Common/ProductCard';

export default {
  name: 'SearchResults',
  components: {
    SfMegaMenu,
    SfList,
    SfBanner,
    SfIcon,
    // SfProductCard,
    SfScrollable,
    SfMenuItem,
    SfButton,
    SfImage,
    ProductCard,
    SfLoader
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    result: {
      type: Object
    },
    term: {
      type: String,
      default: ''
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  setup(props, { emit }) {
    const isSearchOpen = ref(props.visible);
    const products = computed(() => props.result?.products);
    const categories = computed(() => props.result?.categories);
    const {
      addItem: addItemToWishlist,
      isInWishlist,
      removeItem: removeItemFromWishlist,
      wishlist
    } = useWishlist();

    watch(
      () => props.visible,
      (newVal) => {
        isSearchOpen.value = newVal;
        if (isSearchOpen.value) {
          document.body.classList.add('no-scroll');
        } else {
          document.body.classList.remove('no-scroll');
          emit('removeSearchResults');
        }
      }
    );

    const removeProductFromWishlist = (productItem) => {
      const productsInWhishlist = computed(() =>
        wishlistGetters.getItems(wishlist.value)
      );
      const product = productsInWhishlist.value.find(
        (wishlistProduct) => wishlistProduct.variant.sku === productItem.sku
      );
      removeItemFromWishlist({ product });
    };

    const closePopup = () => {
      emit('close')
    };

    return {
      isSearchOpen,
      productGetters,
      products,
      categories,
      addItemToWishlist,
      isInWishlist,
      removeProductFromWishlist,
      closePopup
    };
  }
};
</script>
<style lang="scss" scoped>
.search-result-cus p {
  margin-left: var(--spacer-sm);
  font-size: 16px;
  padding-right: 16px;
}
.search-result-cus p b {
  color: #f0632b;
  text-transform: capitalize;
}
.search {
  position: absolute;
  right: 0;
  left: 0;
  z-index: 3;
  --mega-menu-column-header-margin: var(--spacer-sm) 0 var(--spacer-xl);
  --mega-menu-content-padding: 0;
  --mega-menu-height: auto;
  @include for-desktop {
    --mega-menu-content-padding: var(--spacer-xl) 0;
  }
  &__wrapper-results {
    display: flex;
    flex-direction: column;
    @include for-desktop {
      flex-direction: row;
      flex: 1;
    }
  }
  &__categories {
    flex: 0 0 220px;
  }
  &__results {
    flex: 1;
  }
  &__header {
    margin-left: var(--spacer-sm);
  }
  ::v-deep .sf-bar {
    display: none;
  }
  ::v-deep .sf-mega-menu-column__header {
    display: flex;
    margin-bottom: 0;
    @include for-desktop {
      display: flex;
    }
  }
  button {
    &.search-close {
      padding: 0;
      width: 40px;
      height: 40px;
      border-radius: 50% !important;
      position: absolute;
      right: 0;
      top: 10px;
      z-index: 2;
      &::before {
        content: none;
      }
      .sf-icon {
        &.color-white {
          --icon-color: #fff;
        }
      }
    }
  }
}

.results {
  &--desktop {
    --scrollable-max-height: 69vh;
  }
  &--mobile {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    background: var(--c-white);
    padding: var(--spacer-base) var(--spacer-sm);
    --product-card-max-width: 9rem;
  }
}
.see-all {
  padding: var(--spacer-xl) 0 0 var(--spacer-sm);
}
.action-buttons {
  padding: var(--spacer-xl) var(--spacer-sm) var(--spacer-3xl);
  background: var(--c-white);
  width: 100%;
  &__button {
    width: calc(100% - 32px);
  }
}
.results-listing {
  display: flex;
  flex-wrap: wrap;
  margin-left: var(--spacer-2xs);
}
.result-card {
  margin: var(--spacer-sm) 0;
  @include for-desktop {
    margin: var(--spacer-2xs) 0;
  }
}

.before-results {
  box-sizing: border-box;
  padding: var(--spacer-base) var(--spacer-sm) var(--spacer-2xl);
  width: 100%;
  text-align: center;
  @include for-desktop {
    padding: 0;
  }
  &__picture {
    --image-width: 230px;
    margin-top: var(--spacer-2xl);
    @include for-desktop {
      --image-width: 18.75rem;
      margin-top: var(--spacer-base);
    }
  }
  &__paragraph {
    font-family: var(--font-family--secondary);
    font-weight: var(--font-weight--normal);
    font-size: var(--font-size--base);
    color: var(--c-text-muted);
    margin: 0;
    @include for-desktop {
      font-size: var(--font-size--lg);
    }
    &:first-of-type {
      margin: var(--spacer-xl) auto var(--spacer-xs);
    }
  }
  &__button {
    margin: var(--spacer-xl) auto;
    width: 100%;
  }
}
@media (max-width: 1250px) {
  .search {
    button {
      &.search-close {
        right: 15px;
      }
    }
  }
}
@media (max-width: 1023px) {
  .search {
    button {
      &.search-close {
        width: 30px;
        height: 30px;
        right: 15px;
        top: 12px;
      }
    }
  }
  .results--mobile {
    overflow: auto;
    max-height: calc(100vh - 200px);
  }
  .smartphone-only {
    .action-buttons__button {
      display: none;
    }
  }
}
</style>
