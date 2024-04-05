<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <SfHeading
      v-e2e="'billing-heading'"
      :level="3"
      :title="$t('pages.checkout.billing.billing_heading')"
      class="sf-heading--left sf-heading--no-underline title"
    />
    <AddressPicker
      v-if="isAuthenticated && savedAddresses"
      v-model="selectedSavedAddressId"
      :addresses="savedAddresses.addresses"
      :saved-address="checkoutBillingAddress"
      :onClick="getFormClear"
    />
    <SfLoader
      :loading="continueToPayment"
      :class="{ loader: continueToPayment }"
    >
      <form @submit.prevent="handleSubmit(handleFormSubmit)">
        <div v-if="!selectedSavedAddressId" class="form">
          <ValidationProvider
            name="company"
            slim
          >
            <SfInput
              v-e2e="'billing-company'"
              v-model="form.company"
              :label="$t('pages.checkout.billing.company_label')"
              name="company"
              class="form__element"
            />
          </ValidationProvider>
          <ValidationProvider
            name="firstName"
            rules="required|min:2"
            v-slot="{ errors }"
            slim
          >
            <SfInput
              v-e2e="'billing-firstName'"
              v-model="form.firstName"
              :label="$t('pages.checkout.billing.first_name_label')"
              name="firstName"
              class="form__element form__element--half"
              required
              :valid="!errors[0]"
              :errorMessage="errors[0]"
            />
          </ValidationProvider>
          <ValidationProvider
            name="lastName"
            rules="required|min:2"
            v-slot="{ errors }"
            slim
          >
            <SfInput
              v-e2e="'billing-lastName'"
              v-model="form.lastName"
              :label="$t('pages.checkout.billing.last_name_label')"
              name="lastName"
              class="form__element form__element--half form__element--half-even"

              required
              :valid="!errors[0]"
              :errorMessage="errors[0]"
            />
          </ValidationProvider>
          <ValidationProvider
          name="addressLine2"        
          rules=required|min:2|max:30
          v-slot="{ errors }"
          slim
          >
          <SfInput
            v-e2e="'billing-apartment'"
            v-model="form.addressLine2"
            :label="$t('pages.checkout.billing.apartment_label')"
            name="apartment"
            class="form__element form__element--half"

              required
              :valid="!errors[0]"
              :errorMessage="errors[0]"
          />
        </ValidationProvider>  
        <ValidationProvider
          name="addressLine1"        
          rules=max:30
          v-slot="{ errors }"
          slim
          >
          <SfInput
              v-e2e="'shipping-addressLine1'"
              v-model="form.addressLine1"
              :label="$t('pages.checkout.shipping.street_label')"
              name="addressLine1"
              class="form__element form__element--half form__element--half-even"
              :valid="!errors[0]"
              :errorMessage="errors[0]"
      
          />
        </ValidationProvider>          
          <ValidationProvider
            name="city"
            rules="required|min:2"
            v-slot="{ errors }"
            slim
          >
            <SfInput
              v-e2e="'billing-city'"
              v-model="form.city"
              :label="$t('pages.checkout.billing.city_label')"
              name="city"
              class="form__element"
              required
              :valid="!errors[0]"
              :errorMessage="errors[0]"
            />
          </ValidationProvider>
          <ValidationProvider
            v-if="states && states.length > 0"
            v-slot="{ errors }"
            name="state"
            rules="required"
            slim
          >
            <SfSelect
              class="form__element form form__select sf-select--underlined"
              v-model="form.state"
              name="state"
              :label="$t('pages.checkout.billing.state_label')"
              :required="isStateRequired"
              :valid="!errors[0]"
              :errorMessage="errors[0]"
            >
              <SfSelectOption
                v-for="{ code, name } in states"
                :key="code"
                :value="code"
              >
                {{ name }}
              </SfSelectOption>
            </SfSelect>
          </ValidationProvider>
          <ValidationProvider
            name="country"
            rules="required|min:2"
            v-slot="{ errors }"
            slim
          >
            <SfSelect
              v-e2e="'billing-country'"
              v-model="form.country"
              :label="$t('pages.checkout.billing.country_label')"
              name="country"
              class="form__element form__element--half form__select sf-select--underlined"
              required
              :valid="!errors[0]"
              :errorMessage="errors[0]"
              :selected="form.country"
            >
              <SfSelectOption
                v-for="countryOption in countries"
                :key="countryOption.key"
                :value="countryOption.key"
              >
                {{ countryOption.label }}
              </SfSelectOption>
            </SfSelect>
          </ValidationProvider>
          <ValidationProvider
            name="zipCode"
            rules="required|min:2"
            v-slot="{ errors }"
            slim
          >
            <SfInput
              v-e2e="'billing-zipcode'"
              v-model="form.postalCode"
              :label="$t('pages.checkout.billing.postal_code_label')"
              name="zipCode"
              class="form__element form__element--half form__element--half-even"
              required
              :valid="!errors[0]"
              :errorMessage="errors[0]"
            />
          </ValidationProvider>
          <ValidationProvider
            name="phone"
            :rules="{
              required: { allowFalse: false },
              max: 13,
              min: 8,
              regex: /^(\+61)[0-9]+$/,
            }"
            v-slot="{ errors }"
            slim
          >
            <SfInput
              v-e2e="'billing-phone'"
              v-model="form.phone"
              :label="$t('pages.checkout.billing.phone_number_label')"
              name="phone"
              class="form__element form__element--half"
              required
              :valid="!errors[0]"
              :errorMessage="errors[0]"
            />
          </ValidationProvider>
        </div>
        <!-- <div class="form">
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
        </div> -->
        <div class="form">
          <div class="form__action">
            <SfButton
              class="sf-button color-secondary form__back-button"
              type="button"
              @click="backButton"
            >
              {{ $t('pages.checkout.billing.button_go_back_label') }}
            </SfButton>
            <SfButton
              v-e2e="'continue-to-payment'"
              class="form__action-button"
              type="submit"
              :disabled="continueToPayment || loadingStates"
            >
              {{
                $t('pages.checkout.billing.button_continue_to_payment_label')
              }}
            </SfButton>
          </div>
        </div>
      </form>
    </SfLoader>
  </ValidationObserver>
</template>

<script>
import {
  SfHeading,
  SfInput,
  SfButton,
  SfSelect,
  SfRadio,
  SfCheckbox,
  SfLoader,
} from '@storefront-ui/vue';
import {
  ref,
  watch,
  computed,
  onMounted,
  useRouter,
} from '@nuxtjs/composition-api';
import { onSSR } from '@vue-storefront/core';
import {
  useBilling,
  useCountry,
  useUser,
  useUserBilling,
  useShipping,
  useShippingProvider,
  useCart
} from '@vue-storefront/spree';
import { Logger, useVSFContext } from '@vue-storefront/core';
import { required, min, digits, max, regex } from 'vee-validate/dist/rules';
import { ValidationProvider, ValidationObserver, extend } from 'vee-validate';
import AddressPicker from '~/components/Checkout/AddressPicker';
import _ from 'lodash';

export default {
  name: 'Billing',
  components: {
    SfHeading,
    SfInput,
    SfButton,
    SfSelect,
    SfRadio,
    SfCheckbox,
    AddressPicker,
    ValidationProvider,
    ValidationObserver,
    SfLoader,
  },
  created() {
    extend('required', {
      ...required,
      message: this.$i18n.t('shared.validation.required'),
    });
    extend('min', {
      ...min,
      message: this.$i18n.t('shared.validation.min'),
    });
    extend(/*'digits'*/ 'max', {
      /*...digits,*/
      ...max,
      message: this.$i18n.t('shared.validation.max'),
    });
    // extend('regex', {
    //   ...regex,
    //   message: 'Phone format is not correct'
    // });
    extend('regex', {
      ...required,
      message: 'Phone number is required',
    });
  },
  setup(_props, { root }) {
    const { billing: checkoutBillingAddress, load, save } = useBilling();
    const {
      state: shipments,
      save: saveShipments,
    } = useShippingProvider();
    const { countries, states, load: loadCountries, loadStates } = useCountry();
    const { isAuthenticated } = useUser();
    const { billing: savedAddresses, load: loadSavedAddresses } =
      useUserBilling();
      const { setCart } = useCart();
      const { $spree } = useVSFContext();
      const context = useVSFContext();
    const router = useRouter();
    // const authorityToLeave = ref(null);

    const loadingStates = ref(false);

    const selectedSavedAddressId = ref(undefined);
    const continueToPayment = ref(false);
    const form = ref({
      firstName: '',
      lastName: '',
      addressLine1: '',
      addressLine2: '',
      company:'',
      city: '',
      state: '',
      country: 'AU',
      postalCode: '',
      phone: null,
      authority_to_leave: false,
    });

    const selectedSavedAddress = computed(() => {
      if (!selectedSavedAddressId.value) {
        return undefined;
      }

      return savedAddresses.value.addresses.find(
        (e) => e._id === selectedSavedAddressId.value
      );
    });
    const isStateRequired = computed(
      () =>
        form.value.country &&
        countries.value.find((e) => e.key === form.value.country).stateRequired
    );

    // const authorityToLeaveChanged = (value) => {
    //   authorityToLeave.value = value;
    //   if (authorityToLeave.value == 'falseValue') {
    //     form.value.authority_to_leave = false;
    //   } else {
    //     form.value.authority_to_leave = true;
    //   }
    // };

    const backButton = () => {
      continueToPayment.value = true;
      router.push(root.localePath({ name: 'shipping' }));
    };

    const handleFormSubmit = async () => {
      continueToPayment.value = true;
      let authority=sessionStorage.getItem("authority_to_leave")
        if(authority == "true" || authority == true){
          authority=true;
        }else{
          authority=false; 
        }
      if (isAuthenticated.value && selectedSavedAddress.value) {
        let shippingAddress = selectedSavedAddress.value;
        shippingAddress.authority_to_leave = authority;
        await save({ billingDetails: shippingAddress });
      } else {
        form.value.authority_to_leave=authority;
        await save({ billingDetails: form.value });
      }

      let data = sessionStorage.getItem("shippingMethod");
      
      if(data){
        data = JSON.parse(data);
        await saveShipments({ shippingMethod: data });
      }
      router.push(root.localePath('/checkout/payment'));
    };

    const isEqualAddress = (a, b) => {
      const aWithoutId = _.omit(a, ['_id']);
      const bWithoutId = _.omit(b, ['_id']);
      return _.isEqual(aWithoutId, bWithoutId);
    };

    const populateSelectedAddressId = () => {
      if (checkoutBillingAddress.value && savedAddresses.value?.addresses) {
        selectedSavedAddressId.value = savedAddresses.value.addresses.find(
          (e) => isEqualAddress(e, checkoutBillingAddress.value)
        )?._id;
      }
    };

    onMounted(async () => {
      await load();
      await loadSavedAddresses();
      await loadCountries();

      if (form.value.country) {
        loadingStates.value = true;
        await loadStates(form.value.country);
        loadingStates.value = false;
      }
      // if (checkoutBillingAddress.value) {
      //   form.value = _.omit(checkoutBillingAddress.value, ['_id']);
      // }

      populateSelectedAddressId();
      const updatedCart = await $spree.api.getCart();
      setCart(updatedCart);
    });



    watch(
      () => form.value.country,
      async (newValue, oldValue) => {
        if (newValue !== oldValue) {
          loadingStates.value = true;
          form.value.state = null;
          await loadStates(newValue);
          loadingStates.value = false;
        }
      }
    );

    const getFormClear = ()=> {
     form.value = {
          email: '',
          firstName: '',
          lastName: '',
          company:'',
          addressLine1: '',
          addressLine2: '',
          city: '',
          state: '',
          country: 'AU',
          postalCode: '',
          phone: null,
          authority_to_leave: false,
        };
    }

    return {
      router,
      isAuthenticated,
      form,
      countries,
      states,
      isStateRequired,
      savedAddresses,
      selectedSavedAddressId,
      checkoutBillingAddress,
      handleFormSubmit,
      continueToPayment,
      backButton,
      loadingStates,
      getFormClear
      // authorityToLeaveChanged,
      // authorityToLeave,
    };
  },
};
</script>
<style lang="scss" scoped>
.title {
  margin: var(--spacer-xl) 0 var(--spacer-base) 0;
}
.form {
  &__select {
    display: flex;
    align-items: center;
    flex-direction: column;
    --select-option-font-size: var(--font-size--lg);
    ::v-deep .sf-select__dropdown {
      font-size: var(--font-size--lg);
      margin: 0;
      color: var(--c-text);
      font-family: var(--font-family--secondary);
      font-weight: var(--font-weight--normal);
    }
    .sf-select__error-message {
      width: 100%;
      margin-top: var(--spacer-xs);
    }
  }
  @include for-desktop {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
  &__element {
    margin: 0 0 var(--spacer-sm) 0;
    @include for-desktop {
      flex: 0 0 100%;
    }
    &--half {
      @include for-desktop {
        flex: 1 1 50%;
      }
      &-even {
        @include for-desktop {
          padding: 0 0 0 var(--spacer-xl);
        }
      }
    }
  }
  &__group {
    display: flex;
    align-items: center;
  }
  &__action {
    @include for-desktop {
      flex: 0 0 100%;
      display: flex;
    }
  }
  &__action-button,
  &__back-button {
    --button-width: 100%;
    @include for-desktop {
      --button-width: auto;
    }
  }
  &__action-button {
    &--secondary {
      @include for-desktop {
        order: -1;
        --button-margin: 0;
        text-align: left;
      }
    }
    &--add-address {
      width: 100%;
      margin: 0;
      @include for-desktop {
        margin: 0 0 var(--spacer-lg) 0;
        width: auto;
      }
    }
  }
  &__back-button {
    margin: var(--spacer-xl) 0 var(--spacer-sm);
    &:hover {
      color: white;
    }
    @include for-desktop {
      margin: 0 var(--spacer-xl) 0 0;
    }
  }
  &__back-button {
    margin: 0 0 var(--spacer-sm) 0;
    @include for-desktop {
      margin: 0 var(--spacer-xl) 0 0;
    }
  }
}
.payment-methods {
  @include for-desktop {
    display: flex;
    padding: var(--spacer-lg) 0;
    border: 1px solid var(--c-light);
    border-width: 1px 0;
  }
}
.payment-method {
  --radio-container-align-items: center;
  --ratio-content-margin: 0 0 0 var(--spacer-base);
  --radio-label-font-size: var(--font-base);
  --radio-background: transparent;
  white-space: nowrap;
  border: 1px solid var(--c-light);
  border-width: 1px 0 0 0;
  &:last-child {
    border-width: 1px 0;
  }
  --radio-background: transparent;
  @include for-desktop {
    border: 0;
    --radio-border-radius: 4px;
  }
}
</style>
