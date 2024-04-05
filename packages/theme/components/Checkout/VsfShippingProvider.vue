<template>
  <SfLoader
    :loading="continueToBillingVal"
    :class="{ loader: continueToBillingVal }"
  >
    <div>
      <ShippingRatePicker
        v-for="(shipment, index) in shipments"
        :key="shipment.id"
        :name="`Shipment #${index + 1}`"
        :shipment="shipment"
        class="vsf-shipping-provider__rate-picker"
        @change="
          (shippingRateId) => selectShippingRate(shipment.id, shippingRateId)
        "
      />
     <div class="form__action special-inst-field">
        <ValidationProvider
          name="special_instructions"
          :rules="{
            required: false,
            max: 60,
          }"
          v-slot="{ errors }"
          slim
        >
        <label>Shipping Instructions (Optional)</label>
          <SfTextarea
            :class="{ 'disable-input': continueToBillingVal }"
            v-model="specialInstructions.special_instructions"            
            name="special_instructions"
            class="form__element w-full block"
            :valid="!errors[0]"
            :errorMessage="errors[0]"
            autofocus=true         
            rows=2
            placeholder="Write here...."
            characterLimit="61"
          />

        </ValidationProvider>
      </div>
      <div class="form__action">
        <SfRadio
          v-e2e="'payment-method'"
          :key="0"
          :label="$t('pages.checkout.shipping.authority_to_leave')"
          name="authorityToLeave"
          class="form__radio"
          value="trueValue"
          :selected="authorityToLeave"
          @input="authorityToLeaveChanged('trueValue')"
        />
        <SfRadio
          v-e2e="'payment-method'"
          :key="1"
          :label="$t('pages.checkout.shipping.authority_to_leave_disable')"
          name="authorityToLeave"
          class="form__radio"
          value="falseValue"
          :selected="authorityToLeave"
          @input="authorityToLeaveChanged('falseValue')"
        />
      </div>
      <div class="form__action">
        <SfButton
          v-e2e="'get-back-to-shipping'"
          class="sf-button color-secondary checkout__button"
          type="button"
          @click="getBackToShippingDetails()"
          :disabled="continueToBillingVal"
        >
          {{ $t('Change shipping details') }}
        </SfButton>
        <SfButton
          v-e2e="'continue-to-billing'"
          class="checkout__button"
          type="button"
          @click="save"
          :disabled="(continueToBillingVal || ShippingInstructionValidation || OnMountLoading)"
        >
          {{
            (isCopyToBillingSelectedVal== true) ?  $t('pages.checkout.billing.button_continue_to_payment_label')   :
            $t('components.checkout.vsf_shipping_provider.continue_to_billing')
          }}
        </SfButton>
      </div>
    </div>
  </SfLoader>
</template>

<script>
import { SfButton, SfLoader, SfRadio, SfInput, SfTextarea } from '@storefront-ui/vue';
import { computed, ref, onMounted } from '@nuxtjs/composition-api';
import { Logger, useVSFContext } from '@vue-storefront/core';
import {
  useCart,
  useShippingProvider,
  useShipping,
} from '@vue-storefront/spree';
import ShippingRatePicker from '~/components/Checkout/ShippingRatePicker.vue';
import { ValidationProvider, ValidationObserver, extend } from 'vee-validate';

export default {
  name: 'VsfShippingProvider',
  props: {
    updateBillingStatus: Function,
    continueToBilling: Boolean,
    isCopyToBillingSelected:Boolean,
    buttonText: {
      type: String,
      required: true,
    },
  },
  components: {
    SfButton,
    ShippingRatePicker,
    SfLoader,
    ValidationProvider,
    SfRadio,
    SfInput,
    SfTextarea
  },

  setup(_props, { emit }) {
    const specialInstructions = ref({ special_instructions: '' });
    const { $spree } = useVSFContext();
    const { setCart } = useCart();
    const {
      state: shipments,
      save: saveShipments,
      load: loadShipments,
      error:shipmentError
    } = useShippingProvider();
    const { $toast } = useVSFContext();
    const context = useVSFContext();
    const formIsLoading = ref(false);
    const { save: saveShipping } = useShipping();
    const form = ref({
      authority_to_leave: false,
    });
    const getBackToShippingDetails = () => emit('back');
    const continueToBillingVal = computed(() => _props.continueToBilling);
    const isCopyToBillingSelectedVal =computed(() => _props.isCopyToBillingSelected);

    const updatedCart=ref({})
    const OnMountLoading=ref(false);

    const selectedShippingRates = ref({});
    const authorityToLeave = ref(null);
    const authorityToLeaveChanged = (value) => {
      authorityToLeave.value = value;

      if (authorityToLeave.value == 'falseValue') {
        form.value.authority_to_leave = false;
      } else {
        form.value.authority_to_leave = true;
      }
    };
    const ShippingInstructionValidation=ref(false);
    const checkSpecialInstructionsLength =() =>{
      var myLength=specialInstructions.value.special_instructions.length
      if(myLength == 0){
        ShippingInstructionValidation.value=false;
      }else if(myLength >=61){
        ShippingInstructionValidation.value=true;
      }else{
        ShippingInstructionValidation.value=false;
      } 
    }

    // const allShipmentsSelected = computed(() => {
    //   const shippingCodes = Object.values(selectedShippingRates.value);
    //   return shippingCodes.length && shippingCodes.every(e => e !== null);
    // });

    onMounted(async () => {
      OnMountLoading.value=true;
      authorityToLeaveChanged('trueValue');
      await loadShipments();
      updatedCart.value=await $spree.api.getCart();
      // setCart(updatedCart.value);
      OnMountLoading.value=false;
    });

    const selectShippingRate = (shipmentId, shippingRateId) => {
      selectedShippingRates.value = {
        //...selectedShippingRates.value,
        [shipmentId]: shippingRateId,
      };
    };

    const save = async () => {
      formIsLoading.value = true;
      try {
        _props.updateBillingStatus(true);

        // const updatedCart = await $spree.api.getCart();
        let billingAddress;
        if (updatedCart?.value?.address?.billing) {
          billingAddress = updatedCart?.value?.address.billing;
        } else {
          billingAddress = {};
        }

        sessionStorage.setItem("authority_to_leave",form.value.authority_to_leave)

        billingAddress.authority_to_leave = form.value.authority_to_leave;
        // setCart(updatedCart);
        // var customQuery={
        //   billingAddress:billingAddress,
        //   specialInstructions:specialInstructions.value.special_instructions
        // }

          let instructionResponse = await context.$spree.api.saveShippingInstructions(specialInstructions.value,{billingAddress:billingAddress});
          if (instructionResponse && instructionResponse.summary) {
            $toast.error(instructionResponse.summary, { duration: 5000 });
            // return true;
          }
          sessionStorage.setItem("shippingMethod", JSON.stringify(selectedShippingRates.value));
          await saveShipments({ shippingMethod: selectedShippingRates.value });
        // if(shipmentError.value.save){
        // $toast.error(shipmentError.value.save.message, { duration: 5000 });
        // formIsLoading.value = false;
        // _props.updateBillingStatus(false);
        // return true;
        // }
        emit('submit');
      } catch (e) {
        formIsLoading.value = false;
        _props.updateBillingStatus(false);
        Logger.error('VsfShippingProvider', e);
      }
      formIsLoading.value = false;
    };

    return {
      shipments,
      // allShipmentsSelected,
      selectShippingRate,
      save,
      getBackToShippingDetails,
      continueToBillingVal,
      isCopyToBillingSelectedVal,
      authorityToLeaveChanged,
      authorityToLeave,
      specialInstructions,
      formIsLoading,
      ShippingInstructionValidation,
      checkSpecialInstructionsLength,
      OnMountLoading
    };
  },
};
</script>

<style lang="scss" scoped>
.vsf-shipping-provider__rate-picker {
  margin-bottom: var(--spacer-base);
}

.form {
  &__action {
    @include for-desktop {
      flex: 0 0 100%;
      display: flex;
    }
  }
}

.checkout__button {
  margin: var(--spacer-xl) 0 var(--spacer-sm);

  &:hover {
    color: white;
  }

  @include for-desktop {
    margin: 0 var(--spacer-xl) 0 0;
  }
}
.form__action.special-inst-field span, .form__action.special-inst-field div {
    width: 100%;
}
.form__action.special-inst-field
textarea#special_instructions {
    resize: none;
    border-radius: 4px;
    margin-top: 9px;
    width: 100%;
}

</style>
