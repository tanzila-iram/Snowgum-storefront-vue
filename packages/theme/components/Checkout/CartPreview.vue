<template>
  <div>
    <div class="highlighted">
      <SfHeading
        :level="3"
        :title="$t('components.checkout.cart_preview.order_summary')"
        class="sf-heading--left sf-heading--no-underline title"
      />
    </div>
    <div class="highlighted">
      <SfProperty
        :name="$t('components.checkout.cart_preview.products')"
        :value="totalItems"
        class="sf-property--full-width sf-property--large property"
      />
      <SfProperty
        :name="$t('components.checkout.cart_preview.subtotal')"
        :value="$n(totals.subtotal, 'currency')"
        :class="['sf-property--full-width', 'sf-property--large property', { discounted: hasSpecialPrice }]"
      />
      <SfProperty
        :name="'Tax: GST (Included in Price)'"
        :value="$n(taxAmount || 0, 'currency')"
        :class="['sf-property--full-width', 'sf-property--large property', { discounted: hasSpecialPrice }]"
      />
      <SfProperty
        v-if="blackFridayDiscount"
        :name="'15% Black Friday Discount'"
        :value="$n(blackFridayDiscount || 0, 'currency')"
        :class="['sf-property--full-width', 'sf-property--large property']"
      />
      <SfProperty
        v-for="discount in discounts"
        :key="discount.id"
        :name="discount.name + (discount.code && ` (${discount.code})`)"
        :value="'-' + $n(discount.value, 'currency')"
        class="sf-property--full-width sf-property--small"
      />
     <SfProperty
        v-if="hasSpecialPrice"
        :value="$n(totals.special, 'currency')"
        class="sf-property--full-width sf-property--small property special-price"
      />
      <!-- v-if="shippingPrice" -->
      <SfProperty
        :name="$t('components.checkout.cart_preview.shipping')"
        :value="$n((shippingPrice || 0), 'currency')"
        class="sf-property--full-width sf-property--large property"
      />
      <SfProperty
        v-for="op in orderPromotions"
        :key="op.id"
        :name="op.name"
        :value="op.amount"
        class="sf-property--full-width sf-property--large"
      />
      <SfProperty
        :name="$t('components.checkout.cart_preview.total')"
        :value="$n(totals.total, 'currency')"
        class="sf-property--full-width sf-property--large property-total"
      />
      <SfProperty
        v-if="(totals.gift_card && totals.gift_card > 0)"
        :name="$t('components.checkout.cart_preview.gift_card')"
        :value="`-${$n(totals.gift_card, 'currency')}`"
        class="sf-property--full-width sf-property--small property-total"
      />
      <SfProperty
        v-if="(totals.gift_card && totals.gift_card)"
        :name="$t('components.checkout.cart_preview.balance')"
        :value="$n(totals.balance, 'currency')"
        class="sf-property--full-width sf-property--large property-total"
      />
    </div>
    <div class="highlighted promo-code">
      <SfInput
        data-cy="cart-preview-input_promoCode"
        v-model="promoCode"
        name="promoCode"
        v-on:keyup="() => changePromoCode()"
        :label="$t('components.checkout.cart_preview.enter_promo_code')"
        class="sf-input--filled promo-code__input"
      />
      <SfButton  class="promo-code__button" @click="() => applyForCoupon({ couponCode: promoCode })">{{ $t('components.checkout.cart_preview.apply') }}</SfButton>

    </div>
    <span class="highlighted coupon-error" v-if="couponError != ''">{{ couponError }}</span>
    <!-- <div class="highlighted">
      <SfCharacteristic
        v-for="{ key, title, description, icon } in $t('components.checkout.cart_preview.characteristics')"
        :key="key"
        :title="title"
        :description="description"
        :icon="icon"
        class="characteristic"
      />
    </div> -->
  </div>
</template>
<script>

import {
  SfHeading,
  SfButton,
  SfCollectedProduct,
  SfProperty,
  SfCharacteristic,
  SfInput,
  SfCircleIcon
} from '@storefront-ui/vue';
import {  useVSFContext } from '@vue-storefront/core';
import { computed, ref ,watch} from '@nuxtjs/composition-api';
import { useCart, cartGetters } from '@vue-storefront/spree';
// import { watch } from 'less';

export default {
  name: 'CartPreview',
  components: {
    SfHeading,
    SfButton,
    SfCollectedProduct,
    SfProperty,
    SfCharacteristic,
    SfInput,
    SfCircleIcon
  },
  setup () {
    const { cart, removeItem, updateItemQty, applyCoupon, error:cartError,removeCoupon } = useCart();

    const listIsHidden = ref(false);
    const couponError=ref("");
    const couponApplied=ref(false);
    const { $toast } = useVSFContext();
    const promoCode = ref('');
    const showPromoCode = ref(false);

    const products = computed(() => cartGetters.getItems(cart.value));
    const orderPromotions = computed(() => cartGetters.getPromotions(cart.value));
    const totalItems = computed(() => cartGetters.getTotalItems(cart.value));
    const totals = computed(() => cartGetters.getTotals(cart.value));
    const discounts = computed(() => cartGetters.getDiscounts(cart.value));
    const shippingPrice = computed(() => cartGetters.getShippingPrice(cart.value));
    const taxAmount = computed(()=>cartGetters.getCartTaxAmount(cart.value));
    const blackFridayDiscount = computed(() => {
      if(totals.value.subtotal > (totals.value?.total- shippingPrice.value)){
        return  (totals.value?.total-shippingPrice.value) - totals.value.subtotal
      }
      return 0;
    });


  const changePromoCode = () => {
    couponError.value="";
    };
    const applyForCoupon = async(data) =>{
      couponError.value="";
      couponApplied.value =false;
     await applyCoupon(data);
     if(cartError?.value?.applyCoupon?.message){
      couponError.value=cartError.value.applyCoupon.message;
      let crossIcon = ' <span class="error-toast" onClick="this.parentElement.remove()"> x </span>';
      $toast.error(couponError.value + crossIcon, { duration: 30000 });
      cartError.value.applyCoupon=null;
     }else{
      couponApplied.value =true;
      $toast.success('Coupon applied successfully', {
          duration: 5000,
        });
     }
    }


    return {
      discounts,
      blackFridayDiscount,
      totalItems,
      listIsHidden,
      products,
      totals,
      shippingPrice,
      promoCode,
      showPromoCode,
      removeItem,
      updateItemQty,
      cartGetters,
      applyCoupon,
      hasSpecialPrice: computed(() => totals.value.special > 0 && totals.value.special < totals.value.subtotal),
      taxAmount,
      changePromoCode,
      applyForCoupon,
      couponError,
      couponApplied,
      orderPromotions
    };
  }
};
</script>

<style lang="scss" scoped>
.highlighted {
  box-sizing: border-box;
  width: 100%;
  background-color: var(--c-light);
  padding: var(--spacer-xl) var(--spacer-xl) 0;
  &:last-child {
    padding-bottom: var(--spacer-xl);
  }
}
.total-items {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacer-xl);
}
.property {
  margin-bottom: var(--spacer-base);
}
.property-total {
  margin-top: var(--spacer-xl);
  padding-top: var(--spacer-lg);
  font-size: var(--font-size-xl);
  border-top: var(--c-white) 1px solid;
  --property-name-font-weight: var(--font-weight--semibold);
  --property-name-color: var(--c-text);
}

.characteristic {
  &:not(:last-child) {
    margin-bottom: var(--spacer-base);
  }
}
.promo-code {
  display: flex;
  align-items: flex-start;
  &__button {
    --button-width: 6.3125rem;
    --button-height: var(--spacer-lg);
  }
  &__input {
    --input-background: var(--c-white);
    flex: 1;
  }
}

.coupon-error {
  display: block;
  color: var(--c-danger);
  padding-top: 0;
}

.discounted {
  &::v-deep .sf-property__value {
    color: var(--c-danger);
    text-decoration: line-through;
  }
}

.special-price {
  justify-content: flex-end;

  &::v-deep .sf-property__name {
    display: none;
  }
}

</style>
