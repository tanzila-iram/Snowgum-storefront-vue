<template>
    <div>
        <ValidationObserver v-slot="{ handleSubmit }" key="gift-card">
            <form
            class="form"
            @submit.prevent="handleSubmit(handlePayment)"
            autocomplete="off"
          >
          <ValidationProvider rules="required" v-slot="{ errors }">
              <SfInput
                v-model="form.code"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                name="Coupon Code"
                :label="'Coupon Code'"
                class="form__element"
              />
            </ValidationProvider>
            <SfButton
              type="submit"
              class="sf-button--full-width form__button"
            >
            Pay
              <!-- <SfLoader :class="{ loader: loading }" :loading="loading"> -->
                <!-- <div>{{ $t('components.login_modal.create_an_account') }}</div> -->
              <!-- </SfLoader> -->
            </SfButton>
            </form>
        </ValidationObserver>
    </div>
</template>
<script>
import { ref, watch, reactive, computed } from '@nuxtjs/composition-api';
import {
  SfInput,
  SfButton,
} from '@storefront-ui/vue';
import { ValidationProvider, ValidationObserver, extend } from 'vee-validate';
import { required, email } from 'vee-validate/dist/rules';
import { onMounted } from '@nuxtjs/composition-api';
import { useVSFContext, Logger } from '@vue-storefront/core';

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
    ValidationObserver
  },
  created() {
    extend('required', {
      ...required,
      message: this.$i18n.t('shared.validation.required')
    });
  },
  setup(props, { emit }) {
    const form = ref({});
    const { $spree, $toast } = useVSFContext();
    const error = reactive({
      giftCard: null
    });

    const resetErrorValues = () => {
      error.giftCard = null;
    };

    const savePayment = async (val) => {
      try {
        const methodId = props.method.id;
        const payload = {code:val.value.code};

        await $spree.api.giftCardPayment(methodId, payload).then((res)=>{console.log(res,'resss')}).catch(err=>{console.log(err.response,"errr"); $toast.error('Failed to pay',{duration:5000})});
      } catch (e) {
        Logger.error(e);
      }
    };

    onMounted(async () => {
      emit('change:payment', { isPaymentReady: true, savePayment });
    });

    const handleForm = (fn) => async () => {
      resetErrorValues();
      await fn({ user: form.value });

      await savePayment(form)

    //   const hasUserErrors = userError.value.giftCard;

    //   if (hasUserErrors) {
    //     error.giftCard = userError.value.giftCard?.message;
    //     return;
    //   }
    //   toggleSignupModal();
    };

    const handlePayment1 = () => async () => {

      console.log(form.value,"formmm")

    };
    const handlePayment = async () => handleForm(handlePayment1)();



    return {
        form,
        handlePayment,
    };
  }
}
</script>