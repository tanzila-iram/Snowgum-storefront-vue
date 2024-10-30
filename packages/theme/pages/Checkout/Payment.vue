<template>
  <div>
    <SfHeading
      :level="3"
      :title="$t('pages.checkout.payment.payment_heading')"
      class="sf-heading--left sf-heading--no-underline title"
    />
    <div class="table-scroll">
      <SfTable class="sf-table--bordered table desktop-only">
        <SfTableHeading class="table__row">
          <SfTableHeader class="table__header table__image">{{
            $t('pages.checkout.payment.item')
          }}</SfTableHeader>
          <SfTableHeader
            v-for="{ key, value } in $t('pages.checkout.payment.table_headers')"
            :key="key"
            class="table__header"
            :class="{ table__description: key === 'description' }"
          >
            {{ value }}
          </SfTableHeader>
        </SfTableHeading>
        <SfTableRow
          v-for="(product, index) in products"
          :key="index"
          class="table__row"
        >
          <SfTableData class="table__image">
            <SfImage
              :src="cartGetters.getItemImage(product)"
              :alt="cartGetters.getItemName(product)"
            />
          </SfTableData>
          <SfTableData class="table__data table__description table__data">
            <div class="product-title">
              {{ cartGetters.getItemName(product) }}
            </div>
            <div class="product-sku">{{ cartGetters.getItemSku(product) }}</div>
          </SfTableData>

          <SfTableData class="table__data">
            <div
              class="product-variation"
              v-for="(value, key) in cartGetters.getItemAttributes(
                product,
                productsVariations
              )"
              :key="key"
            >
              <p v-if="value && value != ''" class="variation">
                <b class="variation-name">{{ key }}</b
                >: {{ value }}
              </p>
            </div>
          </SfTableData>

          <SfTableData class="table__data">{{
            cartGetters.getItemQty(product)
          }}</SfTableData>
          <SfTableData
            :class="`table__data price ${!isAuthenticated && 'line-through'}`"
          >
            <SfPrice
              :regular="
                $n(cartGetters.getItemPrice(product).regular, 'currency')
              "
              :special="
                cartGetters.getItemPrice(product).special &&
                $n(cartGetters.getItemPrice(product).special, 'currency')
              "
              class="product-price"
            />
          </SfTableData>
        </SfTableRow>
      </SfTable>
    </div>
    <div class="order-summary-mobile">
      <transition name="fade">
        <CartPreview key="order-summary" />
      </transition>
    </div>
    <div class="summary">
      <div class="summary__group">
        <div class="desktop-only">
          <div class="summary__total">
            <SfProperty
              name="Subtotal"
              :value="
                $n(
                  totals.special > 0 ? totals.special : totals.subtotal,
                  'currency'
                )
              "
              class="sf-property--full-width property"
            />
          </div>
          <SfProperty
            name="Tax: GST (Included in Price)"
            :value="$n(taxAmount || 0, 'currency')"
            class="sf-property--full-width property"
          />
          <SfDivider />
          <SfProperty
            :name="$t('components.checkout.cart_preview.shipping')"
            :value="$n(shippingPrice || 0, 'currency')"
            class="sf-property--full-width property"
          />
          <SfProperty
            name="Total price"
            :value="$n(totals.total, 'currency')"
            class="sf-property--full-width sf-property--large summary__property-total"
          />
          <SfProperty
            v-if="isStoreCreditApplied"
            name="Store Credit"
            :value="`-${$n(storeCredits, 'currency')}`"
            class="sf-property--full-width sf-property--large summary__property-total"
          />
          <SfProperty
            v-if="totals.gift_card && totals.gift_card > 0"
            name="Gift card"
            :value="`-${$n(totals.gift_card, 'currency')}`"
            class="sf-property--full-width sf-property--small summary__property-total"
          />
          <SfProperty
            v-if="totals.gift_card && totals.gift_card > 0"
            name="Balance"
            :value="$n(totals.balance, 'currency')"
            class="sf-property--full-width sf-property--large summary__property-total"
          />
        </div>

      <div v-if="parseFloat(storeCredits) > 0">
        <!-- Store Credit Applied -->
        <div v-if="isStoreCreditApplied" class="store-credit-applied">
          <h4>${{ parseFloat(storeCredits).toFixed(2) }} in Store Credit will be applied to this order</h4>
          <p v-if="(storeCredits - totals.total) > 0">
              ${{ storeCredits - totals.total }} Store credits still availible
          </p>
          <p v-if="totals.balance > 0">
            Select another payment method for remaining ${{ totals.balance }}
          </p>
          <button :disabled="isLoading" class="store-credit-btn" @click="removeStoreCredit">
            Remove Store Credit
          </button>
        </div>

        <!-- Store Credit Available -->
        <div v-else class="store-credit-available">
          <h4>You have ${{ parseFloat(storeCredits).toFixed(2) }} in Store Credit available</h4>
          <button :disabled="isLoading" class="store-credit-btn" @click="addStoreCredit">
            Add Store Credit
          </button>
        </div>
      </div>

        <ReCaptcha
          sitekey="6LckmwEqAAAAADvjftmg1eTJbcmdL5c0qgrZO9Tj"
          @captcha-success="onCaptchaSuccess"
        />

      <div class="payment-provider-container">
        <VsfPaymentProvider
          v-if="isCaptchaFilled"
          @change:payment="handlePaymentChange"
          :updateIsLoading="updateIsLoading"
          :paymentError="paymentError"
          :isCaptchaFilled="isCaptchaFilled"
        />
          <div v-if="totals.gift_card && totals.gift_card > 0">
            <SfButton
              type="button"
              :disabled="isLoading"
              class="sf-button color-secondary remove-gift-card-btn"
              @click="removeGiftCard"
            >
              Remove
            </SfButton>
          </div>
      </div>

        <!-- <SfCheckbox
          v-e2e="'terms'"
          v-model="terms"
          name="terms"
          class="summary__terms"
        >
          <template #label>
            <div class="sf-checkbox__label">
              {{ $t('pages.checkout.payment.i_agree_to') }}
              <SfLink href="/termsandconditions">
                {{ $t('pages.checkout.payment.terms_and_conditions') }}</SfLink
              >
            </div>
          </template>
        </SfCheckbox> -->

        <div v-e2e="'payment-summary-buttons'" class="summary__action">
          <SfButton
            type="button"
            :disabled="isLoading"
            class="sf-button color-secondary summary__back-button"
            @click="previousPage"
          >
            {{ $t('pages.checkout.payment.go_back') }}
          </SfButton>
          <SfButton
            :disabled="
              isLoading || !isPaymentReady || (!isCaptchaFilled)
            "
            class="summary__action-button"
            id="makePayment"
            @click="processOrder"
          >
            <SfLoader :class="{ loader: isLoading }" :loading="isLoading">
              <div>{{ $t('pages.checkout.payment.pay_now') }}</div>
            </SfLoader>
          </SfButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  SfHeading,
  SfTable,
  SfCheckbox,
  SfButton,
  SfDivider,
  SfImage,
  SfIcon,
  SfPrice,
  SfProperty,
  SfAccordion,
  SfLink,
  SfLoader,
} from '@storefront-ui/vue';
import { onSSR, Logger, useVSFContext } from '@vue-storefront/core';
import { ref, computed, useRouter, onMounted, onBeforeUnmount } from '@nuxtjs/composition-api';
import CartPreview from '~/components/Checkout/CartPreview';
import {
  useMakeOrder,
  useCart,
  cartGetters,
  orderGetters,
  useUser,
} from '@vue-storefront/spree';

import ReCaptcha from '../../components/ReCaptcha/ReCaptcha.vue';
export default {
  name: 'ReviewOrder',
  components: {
    SfHeading,
    SfTable,
    SfCheckbox,
    SfButton,
    SfDivider,
    SfImage,
    SfIcon,
    SfPrice,
    SfProperty,
    SfAccordion,
    SfLink,
    SfLoader,
    CartPreview,
    VsfPaymentProvider: () =>
      import('~/components/Checkout/VsfPaymentProvider'),
    ReCaptcha,
  },
  setup(_props, { root }) {
    const router = useRouter();
    const { cart, load, setCart } = useCart();
    const { make, loading, error: makeError } = useMakeOrder();
    const { $toast, $spree } = useVSFContext();
    const isPaymentReady = ref(false);
    const savePayment = ref(null);
    const isLoading = ref(false);
    const gatewayUsed = ref('');
    const isStoreCreditApplied = ref(false);
    const storeCredits = ref('0.0');
    // const terms = ref(false);

    const { isAuthenticated } = useUser();

    const paymentError = ref('');
    const isCaptchaFilled = ref(false);

    onSSR(async () => {
      await load();
    });


    const initializeStoreCreditFlag = () => {
      const storedFlag = localStorage.getItem('isStoreCreditApplied');
      if (storedFlag !== null) {
        isStoreCreditApplied.value = JSON.parse(storedFlag);
      } else {
        isStoreCreditApplied.value = false;
      }
    };

    const handlePaymentChange = (params) => {
      isPaymentReady.value = params.isPaymentReady;
      savePayment.value = params.savePayment;

      if (params.gatewayUsed) {
        gatewayUsed.value = params.gatewayUsed;
        paymentError.value = '';
      }
    };

    const onCaptchaSuccess = (token) => {
      isCaptchaFilled.value = true;
    };

    const updateIsLoading = () => {
      isLoading.value = false;
    };

    const previousPage = () => {
      isLoading.value = true;
      router.push(root.localePath('/checkout/billing'));
      console.log('cart2222', cart);
    };

    const removeGiftCard = async () => {
      isLoading.value = true;
      await $spree.api.removeGiftCard();
      const updatedCart = await $spree.api.getCart();
      setCart(updatedCart);

      isPaymentReady.value = false;
      isLoading.value = false;
    };

    const getCurrentUser = async () => {
      isLoading.value = true;
      try {
        const currentUser = await $spree.api.getCurrentUser();
        storeCredits.value = currentUser.storeCredits;
      } catch (e) {
        console.log(e);
      }
      isLoading.value = false;
    };

    const removeStoreCredit = async () => {
      isLoading.value = true;
      await $spree.api.removeStoreCredits();
      const updatedCart = await $spree.api.getCart();
      setCart(updatedCart);

      isLoading.value = false;
      isStoreCreditApplied.value = false;
      localStorage.setItem('isStoreCreditApplied', false);
    };

    const addStoreCredit = async () => {
      isLoading.value = true;
      await $spree.api.addStoreCredit();
      const updatedCart = await $spree.api.getCart();
      setCart(updatedCart);

      isStoreCreditApplied.value = true;
      localStorage.setItem('isStoreCreditApplied', true);
      isLoading.value = false;
    };

    const productsVariations = computed(() => {
      let products = cartGetters.getItems(cart.value);

      let variations = [];
      for (let i = 0; i < products.length; i++) {
        if (products[i].options) {
          let productsVariation = Object.keys(products[i].options);
          for (let j = 0; j < productsVariation.length; j++) {
            variations.push(productsVariation[j]);
          }
        }
      }
      variations.filter(
        (value, index, array) => array.indexOf(value) === index
      );
      return variations;
    });

    const trackEvent = (eventName, eventData) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...eventData,
      });
    };

    const processOrder = async () => {
      isLoading.value = true;
      const orderId = orderGetters.getId(cart.value);
      try {
        await savePayment.value();

        isLoading.value = false;
      } catch (e) {
        Logger.error(e);
        isLoading.value = false;
        return;
      }
      if (
        gatewayUsed.value != 'Spree::Gateway::BraintreeVzeroPaypalExpress' &&
        gatewayUsed.value != 'Spree::Gateway::EwayRapid'
      ) {
        //await make();
        if (makeError.value.make) {
          Logger.error(makeError.value.make);

          if (makeError.value.make.message == 'No payment found') {
            paymentError.value =
              'Transaction Failed. Please check your card details carefully.';
            if (gatewayUsed.value == 'Spree::PaymentMethod::GiftCard') {
              $toast.error(paymentError.value, { duration: 5000 });
            }
          } else {
            $toast.error(makeError.value.make.message, { duration: 5000 });
            paymentError.value = '';
          }
          const updatedCart = await $spree.api.getCart();
          setCart(updatedCart);
          isLoading.value = false;
          return;
        }
        //router.push(root.localePath(`/checkout/thank-you?order=${orderId}`));
      }
      else{
        isLoading.value = false;
      }

      let allProducts = [];
      if (cart.value && cart.value.lineItems) {
        cart.value.lineItems.forEach((item) => {
          let product = {
            id: item.id,
            name: item.name,
            variant: item.options?.colour,
            size: item.options?.size,
            price: item.club_price,
            quantity: item?.qty,
          };
          allProducts.push(product);
        });
      }

      trackEvent('purchase', {
        ecommerce: {
          currencyCode: cart.value?.currency,
          purchase: {
            actionField: {
              id: orderId ? orderId : '',
              revenue: cart.value?.totalAmount,
              tax: cart.value?.shipmentMethods[0]?.attributes
                ?.display_tax_amount,
              shipping: cart.value?.shipmentMethods[0]?.attributes?.cost,
              coupon: cart.value?.orderPromotions[0]?.name,
            },
            products: allProducts,
          },
        },
      });
    };
    onBeforeUnmount(() => {
      localStorage.removeItem('isStoreCreditApplied');
    });

    onMounted(async () => {
      const updatedCart = await $spree.api.getCart();
      console.log('Updated Cart', updatedCart);
      setCart(updatedCart);
      initializeStoreCreditFlag();
      getCurrentUser();
    });

    return {
      router,
      isPaymentReady,
      // terms,
      isLoading,
      products: computed(() => cartGetters.getItems(cart.value)),
      totals: computed(() => cartGetters.getTotals(cart.value)),
      taxAmount: computed(() => cartGetters.getCartTaxAmount(cart.value)),
      shippingPrice: computed(() => cartGetters.getShippingPrice(cart.value)),
      cartGetters,
      processOrder,
      handlePaymentChange,
      isAuthenticated,
      previousPage,
      updateIsLoading,
      removeGiftCard,
      removeStoreCredit,
      addStoreCredit,
      isStoreCreditApplied,
      storeCredits,
      paymentError,
      productsVariations,
      CartPreview,
      trackEvent,
      onCaptchaSuccess,
      isCaptchaFilled
    };
  }
};
</script>

<style lang="scss" scoped>
.title {
  margin: var(--spacer-xl) 0 var(--spacer-base) 0;
}
.table {
  margin: 0 0 var(--spacer-base) 0;
  &__row {
    justify-content: space-between;
  }
  @include for-desktop {
    &__header {
      text-align: center;
      &:last-child {
        text-align: right;
      }
    }
    &__data {
      text-align: center;
    }
    &__description {
      text-align: left;
      flex: 0 0 12rem;
    }
    &__image {
      --image-width: 5.125rem;
      text-align: left;
      margin: 0 var(--spacer-xl) 0 0;
    }
  }
}
body .table-scroll td.sf-table__data.table__data .product-variation {
  font-size: 14px;
  text-align: left;
}
body .table-scroll td.sf-table__data.table__data {
  white-space: nowrap;
  text-transform: capitalize;
}
body .table-scroll td.sf-table__data.table__data p.variation {
  margin: 5px 0;
}

.product-sku {
  color: var(--c-text-muted);
  font-size: var(--font-size--sm);
}
.price {
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
}
.product-price {
  --price-font-size: var(--font-size--base);
}
.summary {
  &__terms {
    margin: var(--spacer-base) 0 0 0;
  }
  &__total {
    margin: 0 0 var(--spacer-sm) 0;
    flex: 0 0 16.875rem;
  }
  &__action {
    @include for-desktop {
      display: flex;
      margin: var(--spacer-xl) 0 0 0;
    }
  }
  &__action-button {
    margin: 0;
    width: 100%;
    margin: var(--spacer-sm) 0 0 0;
    @include for-desktop {
      margin: 0 var(--spacer-xl) 0 0;
      width: auto;
    }
    &--secondary {
      @include for-desktop {
        text-align: right;
      }
    }
  }
  &__back-button {
    margin: var(--spacer-xl) 0 0 0;
    width: 100%;
    @include for-desktop {
      margin: 0 var(--spacer-xl) 0 0;
      width: auto;
    }
    color: var(--c-white);
    &:hover {
      color: var(--c-white);
    }
  }
  &__property-total {
    margin: var(--spacer-xl) 0 0 0;
  }
}
.property {
  margin: 0 0 var(--spacer-sm) 0;
  &__name {
    color: var(--c-text-muted);
  }
}
.accordion {
  margin: 0 0 var(--spacer-xl) 0;
  &__item {
    display: flex;
    align-items: flex-start;
  }
  &__content {
    flex: 1;
  }
  &__edit {
    flex: unset;
  }
}
.content {
  margin: 0 0 var(--spacer-xl) 0;
  color: var(--c-text);
  &:last-child {
    margin: 0;
  }
  &__label {
    font-weight: var(--font-weight--normal);
  }
}
body .table-scroll .product-variation,
body .table-scroll .table__description {
  white-space: normal !important;
  padding-left: 10px;
  padding-right: 10px;
}
body .table-scroll {
  max-height: 100%;
  overflow: unset;
  margin-bottom: 20px;
}
.summary__property-total {
    margin-bottom: 20px !important;
}


.payment-provider-container {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.remove-gift-card-btn {
  height:40px;
  margin-top:2rem
}

.store-credit-applied,
.store-credit-available {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  margin: 10px;
  border-radius: 8px;
  text-align: center;
  transition: all 0.3s ease-in-out;
}

.store-credit-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s ease;
}

.store-credit-btn:disabled {
  cursor: not-allowed;
}

/* Store Credit Applied */
.store-credit-applied {
  background-color: #e0f0d9; /* Light green */
  color: #447946; /* Dark green for text */
}

.store-credit-applied h4 {
  margin-bottom: 10px;
}

.store-credit-applied p {
  margin-bottom: 15px;
}

.store-credit-applied .store-credit-btn {
  background-color: #efefef; /* Button background */
  color: #447946; /* Button text color */
}

/* Store Credit Available */
.store-credit-available {
  background-color: #efefef; /* Light gray */
  color: #174265; /* Dark blue for text */
}

.store-credit-available h4 {
  margin-bottom: 10px;
}

.store-credit-available .store-credit-btn {
  background-color: #174265; /* Button background */
  color: #efefef; /* Button text color */
}

/* Responsive Design */
@media (max-width: 768px) {
  .store-credit-applied, .store-credit-available {
    padding: 15px;
  }

  .store-credit-btn {
    padding: 8px 16px;
    font-size: 14px;
  }
}
</style>
