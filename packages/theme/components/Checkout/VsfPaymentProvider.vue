<template>
  <div class="cus-payment-method">
    <p class="credit-card-wish" v-if="(isGuest && isCaptchaFilled)">
      CREDIT CARD: If you wish to use a credit card, please phone 03 8401 5907
      (9am to 5pm Monday to Friday)
    </p>
    <p class="credit-card-wish" v-if="(isGuest && isCaptchaFilled)">
      CREDIT CARD: If you wish to use a credit card, please phone 03 8401 5907
      (9am to 5pm Monday to Friday)
    </p>
    <div v-for="method in paymentMethods" :key="method.type">
      <!-- <SfRadio
        v-e2e="'payment-method'"
        :key="method.type"
        :label="method.label"
        :value="method.type"
        :description="method.description"
        :selected="selectedMethod"
        name="paymentMethod"
        class="form__radio"
        @input="selectMethod(method.type)"
      /> -->
      <component
        class="payment-method-details"
        :is="paymentComponent(method.type)"
        :method="method"
        @change:payment="handlePaymentChange"
        :paymentError="paymentError1"
      />
    </div>
  </div>
</template>

<script>
import { SfButton, SfRadio } from '@storefront-ui/vue';
import { ref, onMounted, computed,watch } from '@nuxtjs/composition-api';
import { useVSFContext } from '@vue-storefront/core';
import Stripe from '~/components/Checkout/PaymentMethod/Stripe';
import Check from '~/components/Checkout/PaymentMethod/Check';
import Paypal from '~/components/Checkout/PaymentMethod/Paypal.vue';
import Eway from '~/components/Checkout/PaymentMethod/Eway.vue';
import GiftCard from '~/components/Checkout/PaymentMethod/GiftCard.vue';
import BrainTree from '~/components/Checkout/PaymentMethod/BrainTree.vue';
import { Logger } from '@vue-storefront/core';
import {
  useCart,
  cartGetters,
} from '@vue-storefront/spree';

export default {
  name: 'VsfPaymentProvider',
  props:{
    updateIsLoading:Function,
    paymentError:String,
    isGuest:Boolean,
    isCaptchaFilled:Boolean,
  },
  components: {
    SfButton,
    SfRadio,
    Stripe,
    Check,
    Paypal,
    Eway,
    GiftCard,
    BrainTree
  },

  setup(props, { emit }) {
    const { $spree } = useVSFContext();
    const paymentMethods = ref([]);
    const selectedMethod = ref(null);
    const { cart, } = useCart();
    const totals = computed(() => cartGetters.getTotals(cart.value));
    const totalPayableAmount=computed(() => totals.value.total);

    const paymentError1 =computed(()=>props.paymentError);
    watch(() => totals.value.total, async (newValue, oldValue) => {
      if (newValue !== oldValue) {
        selectedMethod.value="";
        emit('change:payment', { isPaymentReady: false, savePayment: () => {} });
      }
    });

    const selectMethod = (method) => {
      emit('change:payment', { isPaymentReady: false, savePayment: () => {},gatewayUsed:method });
      selectedMethod.value = method;
    };

    const paymentComponent = (type) => {
      switch (type) {
        case 'Spree::Gateway::StripeElementsGateway':
          return 'Stripe';
        case 'Spree::PaymentMethod::Check':
          return 'Check';
        case 'Spree::Gateway::PayPalExpress':
          return 'Paypal';
        case 'Spree::Gateway::EwayRapid':
          return 'Eway';
        case 'Spree::PaymentMethod::GiftCard':
          return 'GiftCard';
        case 'Spree::Gateway::BraintreeVzeroDropInUi':
          return 'BrainTree'
      }
    };

    const handlePaymentChange = (params) => {
      if(params.isLoading){
        props.updateIsLoading();
      }else{
      emit('change:payment', params);
      }
    };

    onMounted(async () => {
      try {
        paymentMethods.value = await $spree.api.getPaymentMethods();
      } catch (e) {
        Logger.error(e);
      }
    });

    return {
      paymentMethods,
      selectedMethod,
      selectMethod,
      paymentComponent,
      handlePaymentChange,
      paymentError1
    };
  }
};
</script>

<style lang="scss" scoped>
  .credit-card-wish {
    font-weight: 600;
    color: #f0652b;
    font-size: 13px;
    margin: 25px 0 0;
  }
  .cus-payment-method .payment-method-details {
    margin-bottom: 0;
  }
</style>
