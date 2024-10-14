<template>
  <div>
    <ValidationObserver v-slot="{ handleSubmit }" key="gift-card">
      <form class="form" @submit.prevent="handleSubmit(handlePayment)" autocomplete="off">
        <ValidationProvider rules="required" v-slot="{ errors }">
          <SfInput v-model="form.code" :valid="!errors[0]" :errorMessage="errors[0]"
                   name="Coupon Code" :label="'Gift Card'" class="form__element"
                   :disabled="(totals.gift_card && totals.gift_card > 0) ? true : false"
          />
        </ValidationProvider>

        <SfButton v-if="totals.gift_card && totals.gift_card <= 0" :disabled="loading || (totals.gift_card && totals.gift_card > 0)" type="submit"
                  class="form__button">
          {{ (totals.gift_card && totals.gift_card > 0) ? "Applied" : "Apply" }}
        </SfButton>

        <SfLoader :class="{ loader: loading }" :loading="loading">
          <div></div>
        </SfLoader>
      </form>
    </ValidationObserver>
  </div>
</template>
<script>
import { ref, watch, reactive, computed, useRouter } from '@nuxtjs/composition-api';
import {
  SfInput,
  SfButton,
  SfLoader
} from '@storefront-ui/vue';
import { ValidationProvider, ValidationObserver, extend } from 'vee-validate';
import { required, email } from 'vee-validate/dist/rules';
import { onMounted } from '@nuxtjs/composition-api';
import { useVSFContext, Logger } from '@vue-storefront/core';
import {
  useCart,
  useMakeOrder,
  cartGetters,
  orderGetters
} from '@vue-storefront/spree';

export default{
    name:'GiftCard',
    props: {
    method: {
      type: Object,
      default: () => {}
    }
  },
  components:{
    SfInput,
    SfButton,
    ValidationProvider,
    ValidationObserver,
    SfLoader
  },
  created() {
    extend('required', {
      ...required,
      message: this.$i18n.t('shared.validation.required')
    });
  }, 
  setup(props, { emit, root }) {
    const form = ref({});
    const loading = ref(false)
    const router = useRouter();
    const { $spree, $toast } = useVSFContext();
    const { setCart,cart } = useCart();
    const { make, error: makeError } = useMakeOrder();
    const error = reactive({
      giftCard: null
    });

    const resetErrorValues = () => {
      error.giftCard = null;
    };

    const MakeOrder = async () => {
      const orderId = orderGetters.getId(cart.value);
      await make();
      if (makeError.value.make) {
        Logger.error(makeError.value.make);
        let myError = '';
        if (makeError.value.make.message == 'No payment found') {
          myError = 'Transaction Failed. Please check your card details carefully.';
        } else {
          myError = makeError.value.make.message;
        }
        $toast.error(myError, { duration: 5000 });
        const updatedCart = await $spree.api.getCart();
        setCart(updatedCart);
        emit('change:payment', { isLoading: true });
        return;
      }
      router.push(root.localePath(`/checkout/thank-you?order=${orderId}`));
    };

    const savePayment =async() =>{
      if(cart.value.balance <= 0){
        await MakeOrder();
      }
    }
    const applyGiftCard = async (val) => {
      try {
        loading.value =true;
        const methodId = props.method.id;
        const payload = {code:val.value.code};
        // console.log(payload," this i payload")
        // form.value.code="";
        await $spree.api.giftCardPayment(methodId, payload);
        const updatedCart = await $spree.api.getCart();
        setCart(updatedCart);
        loading.value=false;
        return true;
      } catch (e) {
        loading.value=false;
        Logger.error(e);
        return false;
      }
    };

    onMounted(async () => {
      emit('change:payment', { isPaymentReady: true, savePayment });
    });

    const handleForm = (fn) => async () => {
      resetErrorValues();
       await fn({ user: form.value });

      await applyGiftCard(form)
      emit('change:payment', { isPaymentReady: true, savePayment });

    //   const hasUserErrors = userError.value.giftCard;

    //   if (hasUserErrors) {
    //     error.giftCard = userError.value.giftCard?.message;
    //     return;
    //   }
    //   toggleSignupModal();
    };

    const handlePayment1 = () => async () => {};
    const handlePayment = async () => handleForm(handlePayment1)();


    return {
        form,
        handlePayment,
        loading,
        totals: computed(() => cartGetters.getTotals(cart.value)),
    };
  }
}
</script>
