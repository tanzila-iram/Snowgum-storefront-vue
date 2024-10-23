<template>
  <div id="cart">
    <div v-bind:class="loading == true ? 'sidebar-overlay on' : 'sidebar-overlay off'
      "></div>
    <SfSidebar v-e2e="'sidebar-cart'" :visible="isCartSidebarOpen" :title="$t('components.cart_sidebar.my_cart')"
      class="sf-sidebar--right" @close="toggleCartSidebar">
      <template #content-top>
        <SfProperty v-if="totalItems" class="sf-property--large cart-summary desktop-only"
          :name="$t('components.cart_sidebar.total_items')" :value="totalItems" />
      </template>
      <SfLoader :class="{ loader: loading }" :loading="loading">
        <transition name="sf-fade" mode="out-in">
          <div v-if="totalItems" key="my-cart" class="my-cart">
            <div :class="`collected-product-list ${!isAuthenticated && 'line-through'
              }`">
              <transition-group name="sf-fade" tag="div">
                <SfCollectedProduct v-for="product in products" v-e2e="'collected-product'" :key="generateKey(product)"
                  :image="cartGetters.getItemImage(product)" :title="cartGetters.getItemName(product)" :regular-price="$n(cartGetters.getItemPrice(product).regular, 'currency')
                    " :special-price="cartGetters.getItemPrice(product).special &&
                      $n(cartGetters.getItemPrice(product).special, 'currency')
                      " :stock="99999" :link="localePath(
                      `/products/${cartGetters.getItemSlug(product)}`
                    )
                      " @click:remove="
                      removeThisItem({ product: { id: product.id } }, product)
                      " class="collected-product">
                  <template #configuration>
                    <div class="collected-product__properties">
                      <SfProperty v-for="(attribute, key ) in cartGetters.getItemAttributes(product, productsVariations)" v-if="attribute" :key="key" :name="key" :value="attribute" />
                    </div>
                  </template>
                  <template #input>
                    <div class="sf-collected-product__quantity-wrapper">
                      <SfQuantitySelector :disabled="loading" :qty="cartGetters.getItemQty(product)" :min="1"
                        class="sf-collected-product__quantity-selector" @input="
                          updateQuantity({
                            product: { id: product.id },
                            quantity: Number($event),
                          })
                          " />
                    </div>
                  </template>
                  <template #actions>
                    <SfButton v-if="!isInWishlist({ product }) && !isWishlistDisabled"
                      class="sf-button--text desktop-only" @click="handleSaveForLaterClick(product)">
                      Save for later
                    </SfButton>
                    <p v-else-if="!isWishlistDisabled" class="wishlist__text desktop-only">
                      {{
                        $t(
                          'components.cart_sidebar.product_already_in_your_wishlist'
                        )
                      }}
                    </p>
                    <!-- <p v-else>{{}}</p> -->
                  </template>
                  <!-- @TODO: remove if https://github.com/vuestorefront/storefront-ui/issues/2022 is done -->
                  <!-- <template #more-actions>{{}}</template> -->
                </SfCollectedProduct>
              </transition-group>
            </div>
          </div>
          <div v-else key="empty-cart" class="empty-cart">
            <div class="empty-cart__banner">
              <!-- <SfHeading
                :title="$t('components.cart_sidebar.go_back_shopping')"
                :level="2" class="empty-cart__heading" :description="
                $t('components.cart_sidebar.your_cart_is_empty_description') " /> -->
              <SfHeading :level="2" class="empty-cart__heading" :description="$t('components.cart_sidebar.your_cart_is_empty_title')
                " />
            </div>
          </div>
        </transition>
      </SfLoader>
      <div class="promotions" v-if="orderPromotions && orderPromotions.length > 0">
          <hr class="divider">
          <p>Promotions Applied:</p>
          <ul>
            <li v-for="promotion in orderPromotions" :key="promotion.id">
              <p style="font-size: medium;">{{ promotion.name }}</p>
              <p style="font-size: medium;"><b>{{ promotion.amount }}</b></p>
            </li>
          </ul>
          <hr class="divider">
      </div>
      <template #content-bottom>
        <transition name="sf-fade">
          <div v-if="totalItems">
            <h5 class="login-join-club" v-if="(!isAuthenticated)"> <a href="/login">Login or Join the Club</a> to save <span
                class="d-flex"> <span>{{ $n(club_price, 'currency') }}</span> </span> on this order</h5>
            <SfProperty
              :name="$t('components.cart_sidebar.subtotal_price')"
              class="sf-property--full-width sf-property--large my-cart__total-price"
            >
              <template #value>
                <SfPrice :regular="$n(totals.subtotal, 'currency')" :special="totals.special !== totals.subtotal
                  ? $n(totals.special, 'currency')
                  : 0
                  " />
              </template>
            </SfProperty>

            <SfProperty name="Tax: GST (Included in Price)"
              class="sf-property--full-width sf-property--large my-cart__total-price">
              <template #value>
                <SfPrice :regular="$n(taxAmount || 0, 'currency')" />
              </template>
            </SfProperty>
            <SfProperty name="Shipping"
              class="sf-property--full-width sf-property--large my-cart__total-price">
              <template #value>
                <SfPrice :regular="$n(shippingPrice || 0,  'currency')" />
              </template>
            </SfProperty>
            <SfProperty name="Total"
              class="sf-property--full-width sf-property--large my-cart__total-price">
              <template #value>
                <SfPrice :regular="$n(totals.total || 0, 'currency')" />
              </template>
            </SfProperty>
            <SfProperty name="Balance"
              class="sf-property--full-width sf-property--large my-cart__total-price">
              <template #value>
                <SfPrice :regular="$n(totals.balance || 0, 'currency')" />
              </template>
            </SfProperty>
            <nuxt-link :to="localePath({ name: 'shipping' })">
              <SfButton class="sf-button--full-width color-secondary" @click="toggleCartSidebar">
                {{ $t('components.cart_sidebar.go_to_checkout') }}
              </SfButton>
            </nuxt-link>
          </div>
          <div v-else>
            <SfButton class="sf-button--full-width color-primary" @click="router.push('/'), toggleCartSidebar()">{{
              $t('components.cart_sidebar.go_back_shopping') }}</SfButton>
          </div>
        </transition>
      </template>
    </SfSidebar>
  </div>
</template>
<script>
import {
  SfSidebar,
  SfHeading,
  SfButton,
  SfIcon,
  SfProperty,
  SfPrice,
  SfCollectedProduct,
  SfImage,
  SfQuantitySelector,
  SfLoader,
} from '@storefront-ui/vue';
import { computed, useRouter, useRoute } from '@nuxtjs/composition-api';
import { useVSFContext } from '@vue-storefront/core';
import {
  useCart,
  cartGetters,
  useWishlist,
  useUser,
} from '@vue-storefront/spree';
import { useUiState } from '~/composables';
import debounce from 'lodash.debounce';
import { wishlistGetters, productGetters } from '@vue-storefront/spree';

export default {
  name: 'Cart',
  components: {
    SfSidebar,
    SfButton,
    SfHeading,
    SfIcon,
    SfProperty,
    SfPrice,
    SfCollectedProduct,
    SfImage,
    SfQuantitySelector,
    SfLoader,
  },
  setup() {
    const { isCartSidebarOpen, toggleCartSidebar } = useUiState();
    const { cart, removeItem, updateItemQty, loading, error } = useCart();
    const products = computed(() => cartGetters.getItems(cart.value));
    const totals = computed(() => cartGetters.getTotals(cart.value));
    const taxAmount = computed(() => cartGetters.getCartTaxAmount(cart.value));
    const cartLineItems = computed(() => cartGetters.getItems(cart.value));
    const totalItems = computed(() => cartGetters.getTotalItems(cart.value));
    const orderPromotions = computed(() => cartGetters.getPromotions(cart.value));
    const shippingPrice = computed(() => cartGetters.getShippingPrice(cart.value));

    const { isAuthenticated } = useUser();

    const club_price = computed(() => {
      let club_price_savings = 0;
      for (let i = 0; i < cartLineItems.value.length; i++) {
        club_price_savings += (cartLineItems.value[i].price.current && cartLineItems.value[i].club_price) ? ((parseFloat(cartLineItems.value[i].price.current) - parseFloat(cartLineItems.value[i].club_price)) * parseFloat(cartLineItems.value[i].qty)) : 0
      }
      return club_price_savings
    });

    const clubPriceSavings = computed(() =>
      cartGetters.clubPriceSavings(cart.value)
    );
    const router = useRouter();
    const route = useRoute();
    const { $spree , $toast } = useVSFContext();
    const errorResult = computed(() => error.value);

    const {
      wishlist,
      addItem: addItemToWishlist,
      isInWishlist,
    } = useWishlist();
    const isWishlistDisabled = computed(() =>
      wishlistGetters.isWishlistDisabled(wishlist.value)
    );

    const trackEventSideBarQty = (eventName, eventData) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...eventData
      });
    };

    const updateQuantity = debounce(async ({ product, quantity }) => {
    const currentCart = await $spree.api.getCart();
    const existingProduct = currentCart.lineItems.find(item => item.id === product.id);
    const existingQuantity = existingProduct ? existingProduct?.qty : 0;
    await updateItemQty({ product, quantity });
    const cart = await $spree.api.getCart();
    if (errorResult?.value?.updateItemQty?.message) {
        let errorMes = errorResult.value.updateItemQty.message;
        $toast.error(errorMes, { duration: 5000 });
        errorResult.value.updateItemQty = null;
    } else {
        $toast.success('Cart updated successfully', { duration: 5000 });
    }
    const quantityChange = quantity - existingQuantity;
    let eventType = '';
    if (quantityChange > 0) {
        eventType = 'addToCart'; 
    } else if (quantityChange < 0) {
        eventType = 'removeFromCart'; 
    }
    let allProducts = [];
    if (cart && cart.lineItems) {
        cart.lineItems.forEach((item) => {
            let product = {
                id: item?.id,
                name: item?.name,
                variant: item?.options?.colour,
                size: item?.options?.size,
                price: item?.club_price,
                quantity: item?.qty,
            };
            allProducts.push(product);
        });
    }
    if (eventType) {
        trackEventSideBarQty(eventType, {
            ecommerce: {
                currencyCode: cart?.currency,
                [eventType === 'addToCart' ? 'add' : 'remove']: {
                    products: allProducts
                }
            }
        });
    }
}, 500);

    const trackEvent = (eventName, eventData) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...eventData
      });
    };

    const removeThisItem = async (data, productData) => {
      await removeItem(data);
       trackEvent('removeFromCart', {
        ecommerce: {
          currencyCode: "AUD",
          remove: {
            products: [
              {
                id: productData?.id,
                name: productData?.name,  
                variant: productData?.options?.colour,
                size: productData?.options?.size,
                price: productData?.club_price,
                quantity: productData?.qty,
              },
            ],
          },
        },
      });

      if (errorResult?.value?.removeItem?.message) {
        let errorMes = errorResult.value.removeItem.message;
        $toast.error(errorMes, { duration: 5000 });
        errorResult.value.removeItem = null;
      } else {
        $toast.success('Item removed from cart successfully', {
          duration: 5000,
        });
      }
    };
    const handleSaveForLaterClick = async (product) => {
      if (!isInWishlist({ product })) {
        await Promise.all([
          addItemToWishlist({ product }),
          removeItem({ product }),
        ]);
      }
    };



    const generateKey = (product) => {
      var newvalue = product.id + Math.floor(Math.random() * 1000);
      return newvalue;
    };
    const productsVariations = computed(() => {
      let products = cartGetters.getItems(cart.value);

      let variations = [];
      for(let i=0; i< products.length; i++){
        if(products[i].options){
          let productsVariation = Object.keys(products[i].options);
          for(let j=0; j < productsVariation.length; j++){
            variations.push(productsVariation[j]);
          }
        }
      }
      variations.filter((value, index, array) => array.indexOf(value) === index);
      return variations;
    });

    return {
      updateQuantity,
      loading,
      products,
      removeItem,
      isCartSidebarOpen,
      toggleCartSidebar,
      totals,
      totalItems,
      cartGetters,
      handleSaveForLaterClick,
      isWishlistDisabled,
      isInWishlist,
      taxAmount,
      club_price,
      isAuthenticated,
      router,
      route,
      generateKey,
      removeThisItem,
      productsVariations,
      trackEvent,
      trackEventSideBarQty,
      orderPromotions,
      shippingPrice
    };
  }
};
</script>

<style lang="scss" scoped>
#cart {
  --sidebar-z-index: 3;
  --overlay-z-index: 3;

  @include for-desktop {
    &>* {
      --sidebar-bottom-padding: var(--spacer-base);
      --sidebar-content-padding: var(--spacer-base);
    }
  }
}

.cart-summary {
  margin-top: var(--spacer-lg);
}

.my-cart {
  flex: 1;
  display: flex;
  flex-direction: column;

  &__total-items {
    margin: 0;
  }

  &__total-price {
    --price-font-size: var(--font-size--xl);
    --price-font-weight: var(--font-weight--medium);
    margin: 0 0 var(--spacer-base) 0;
  }
}

.empty-cart {
  --heading-description-margin: 0 0 var(--spacer-xl) 0;
  --heading-title-margin: 0 0 var(--spacer-xl) 0;
  --heading-title-color: var(--c-primary);
  --heading-title-font-weight: var(--font-weight--semibold);
  display: flex;
  flex: 1;
  align-items: center;
  flex-direction: column;

  &__banner {
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    flex: 1;
  }

  &__heading {
    padding: 0 var(--spacer-base);
  }

  &__image {
    --image-width: 16rem;
    margin: 0 0 var(--spacer-2xl) 7.5rem;
  }

  @include for-desktop {
    --heading-title-font-size: var(--font-size--xl);
    --heading-title-margin: 0 0 var(--spacer-sm) 0;
  }
}

.collected-product-list {
  flex: 1;
}

.collected-product {
  margin: 0 0 var(--spacer-sm) 0;

  &__properties {
    margin: var(--spacer-xs) 0 0 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;
    flex: 2;

    &:first-child {
      margin-bottom: 8px;
    }
  }

  &__actions {
    transition: opacity 150ms ease-in-out;
  }

  &__save,
  &__compare {
    --button-padding: 0;

    &:focus {
      --cp-save-opacity: 1;
      --cp-compare-opacity: 1;
    }
  }

  &__save {
    opacity: var(--cp-save-opacity, 0);
  }

  &__compare {
    opacity: var(--cp-compare-opacity, 0);
  }

  &:hover {
    --cp-save-opacity: 1;
    --cp-compare-opacity: 1;

    @include for-desktop {
      .collected-product__properties {
        display: none;
      }
    }
  }
}

.wishlist__text {
  text-decoration: underline;
  color: gray;
  font-family: var(--font-family--secondary);
  font-size: var(--font-size--sm);
}

.empty-cart__heading {
  .sf-heading__title {
    font-size: 22px;
  }
}

@media (min-width: 1024px) {
  body {
    .sf-collected-product__configuration {
      display: flex;
    }
  }
}

.promotions {
  margin-top: 20px;
}

.promotions ul {
  list-style-type: none;
  padding: 0;
}

.promotions li {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.promotions li span {
  font-weight: bold;
}

.divider {
  border: 0;
  height: 1px;
  background-color: #aeafaf;
  margin: 20px 0;
}
</style>
