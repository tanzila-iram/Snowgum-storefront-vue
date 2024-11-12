<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <SfHeading
      v-e2e="'shipping-heading'"
      :level="3"
      :title="$t('pages.checkout.shipping.shipping_heading')"
      class="sf-heading--left sf-heading--no-underline title"
    />
    <AddressPicker
      v-if="isAuthenticated && savedAddresses"
      v-model="selectedSavedAddressId"
      :key="isFormSubmitted"
      :addresses="savedAddresses.addresses"
      :saved-address="checkoutShippingAddress"
      :isFormSubmitted="isFormSubmitted"
      @input="getBackToShippingDetails()"
      :onClick="getFormClear"
    />
    <SfLoader :loading="loading" :class="{ loader: loading }">
      <form @submit.prevent="handleSubmit(handleFormSubmit)">
        <div v-if="!selectedSavedAddressId" class="form">
          <ValidationProvider
            name="company"
            slim
          >
            <SfInput
              v-on:click="getBackToShippingDetails()"
              :class="{ 'disable-input': isFormSubmitted }"
              v-e2e="'shipping-company'"
              v-model="form.company"
              :label="$t('pages.checkout.shipping.company_label')"
              name="company"
              class="form__element"
            />
          </ValidationProvider>
          <ValidationProvider
            v-if="!isAuthenticated"
            name="email"
            rules="required|email"
            v-slot="{ errors }"
            slim
          >
            <SfInput
              type="email"
              id="email"
              v-on:click="getBackToShippingDetails()"
              :class="{ 'disable-input': isFormSubmitted }"
              v-model="form.email"
              :label="$t('pages.checkout.shipping.email_label')"
              name="email"
              class="form__element"
              :valid="!errors[0]"
              :errorMessage="errors[0]"
              @input="validateEmail(form.email)"
            />
          </ValidationProvider>
          <ValidationProvider
            name="firstName"
            rules="required|min:2"
            v-slot="{ errors }"
            slim
          >
            <SfInput
              v-on:click="getBackToShippingDetails()"
              :class="{ 'disable-input': isFormSubmitted }"
              v-e2e="'shipping-firstName'"
              v-model="form.firstName"
              :label="$t('pages.checkout.shipping.first_name_label')"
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
              v-on:click="getBackToShippingDetails()"
              :class="{ 'disable-input': isFormSubmitted }"
              v-e2e="'shipping-lastName'"
              v-model="form.lastName"
              :label="$t('pages.checkout.shipping.last_name_label')"
              name="lastName"
              class="form__element form__element--half form__element--half-even"
              required
              :valid="!errors[0]"
              :errorMessage="errors[0]"
            />
          </ValidationProvider>
          <ValidationProvider
            name="addressLine2"
            rules="required|min:2|max:30"
            v-slot="{ errors }"
            slim
          >
            <SfInput
              v-on:click="getBackToShippingDetails()"
              :class="{ 'disable-input': isFormSubmitted }"
              v-e2e="'shipping-apartment'"
              v-model="form.addressLine2"
              :label="$t('pages.checkout.shipping.apartment_label')"
              name="apartment"
              class="form__element form__element--half"
              required
              :valid="!errors[0]"
              :errorMessage="errors[0]"  
            />
          </ValidationProvider>  
          <ValidationProvider
            name="addressLine1"
            rules="max:30"
            v-slot="{ errors }"
            slim
          >
            <SfInput
              v-on:click="getBackToShippingDetails()"
              :class="{ 'disable-input': isFormSubmitted }"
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
              v-on:click="getBackToShippingDetails()"
              :class="{ 'disable-input': isFormSubmitted }"
              v-e2e="'shipping-city'"
              v-model="form.city"
              :label="$t('pages.checkout.shipping.city_label')"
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
            class="cus-select-area"
          >
            <SfSelect
              :class="{ 'disable-dropdown': isFormSubmitted }"
              data-cy="shipping-details-input_state"
              class="form__element form form__select sf-select--underlined"
              v-model="form.state"
              name="state"
              :label="$t('pages.checkout.shipping.state_label')"
              :required="isStateRequired"
              :valid="!errors[0]"
              :errorMessage="errors[0]"
              @input="getBackToShippingDetails()"
            >
              <SfSelectOption>Select State</SfSelectOption>
              <SfSelectOption
                v-for="{ code, name } in states"
                :key="code"
                :value="name"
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
            class="cus-select-area"
          >
            <SfSelect
              :class="{ 'disable-dropdown': isFormSubmitted }"
              v-e2e="'shipping-country'"
              v-model="form.country"
              :label="$t('pages.checkout.shipping.country_label')"
              name="country"
              class="form__element form__element--half form__select sf-select--underlined"
              required
              :valid="!errors[0]"
              :errorMessage="errors[0]"
              @input="getBackToShippingDetails()"
              :selected="form.country"
            >
              <SfSelectOption>Select Country</SfSelectOption>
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
            name="postcode"
            rules="required|min:2"
            v-slot="{ errors }"
            slim
          >
            <SfInput
              v-on:click="getBackToShippingDetails()"
              :class="{ 'disable-input': isFormSubmitted }"
              v-e2e="'shipping-zipcode'"
              v-model="form.postalCode"
              :label="$t('pages.checkout.shipping.postal_code_label')"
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
            <!-- rules="required|companyregex:/^(\61)[0-9]+$/" -->
            <SfInput
              v-on:click="getBackToShippingDetails()"
              :class="{ 'disable-input': isFormSubmitted }"
              v-e2e="'shipping-phone'"
              v-model="form.phone"
              :label="$t('pages.checkout.shipping.phone_number_label')"
              name="phone"
              class="form__element"
              required
              :valid="!errors[0]"
              :errorMessage="errors[0]"
            />
          </ValidationProvider>

          <!-- <ValidationProvider
          name="special_instructions"
          :rules="{
            required:false,
            max:60}"
          v-slot="{ errors }"
          slim
          >
            <SfInput
              :class="{ 'disable-input': isFormSubmitted }"
              v-model="specialInstructions.special_instructions"
              label="Shipping Instructions (Optional)"
              name="special_instructions"
              class="form__element"
              :valid="!errors[0]"
              :errorMessage="errors[0]"
            />
          </ValidationProvider> -->
          <SfCheckbox
            class="form__save-address"
            v-if="isAuthenticated && !isFormSubmitted"
            v-model="isSaveAddressSelected"
            :label="$t('pages.checkout.shipping.save_address_label')"
          />
        </div>

        <div class="form">
          <!-- <div v-if="selectedSavedAddressId" class="form__action">
            <ValidationProvider
          name="special_instructions"
          :rules="{
            required:false,
            max:60}"
          v-slot="{ errors }"
          slim
          >
            <SfInput
              :class="{ 'disable-input': isFormSubmitted }"
              v-model="specialInstructions.special_instructions"
              label="Shipping Instructions (Optional)"
              name="special_instructions"
              class="form__element"
              :valid="!errors[0]"
              :errorMessage="errors[0]"
            />
            </ValidationProvider>
            </div> -->
          <div class="form__action">
            <SfCheckbox
              name="shippingToBilling"
              :label="$t('pages.checkout.shipping.shipping_to_billing_label')"
              hintMessage=""
              :required="false"
              infoMessage=""
              errorMessage=""
              valid
              :disabled="isFormSubmitted"
              v-model="isCopyToBillingSelected"
              @change="sameBillingAddress"
            />
          </div>
          <!-- <div class="form__action" v-if="isCopyToBillingSelected">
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
          <div class="form__action">
            <SfButton
              v-if="!isFormSubmitted"
              :disabled="loading || loadingStates"
              class="form__action-button"
              type="submit"
            >
              {{ $t('pages.checkout.shipping.select_shipping_method') }}
            </SfButton>
          </div>
        </div>
        <VsfShippingProvider
          v-if="isFormSubmitted"
          @submit="routeToBillingOrPayment()"
          @back="() => (isFormSubmitted = !isFormSubmitted)"
          :buttonText="buttonText"
          :updateBillingStatus="updateBillingStatus"
          :continueToBilling="continueToBilling"
          :isCopyToBillingSelected="isCopyToBillingSelected"
        />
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
  SfCheckbox,
  SfLoader,
  SfRadio,
  SfTextarea,
} from '@storefront-ui/vue';
import {
  ref,
  watch,
  computed,
  onMounted,
  useRouter,
} from '@nuxtjs/composition-api';
import { onSSR, useVSFContext } from '@vue-storefront/core';
import {
  useBilling,
  useShipping,
  useCountry,
  useUser,
  useUserShipping,
  userShippingGetters,
  useShippingProvider,
} from '@vue-storefront/spree';
import { required, min, digits, max, regex } from 'vee-validate/dist/rules';
import { ValidationProvider, ValidationObserver, extend } from 'vee-validate';
import AddressPicker from '~/components/Checkout/AddressPicker';
import NeverbounceValidateEmail from '../../components/utils/NeverbounceValidateEmail'
import _ from 'lodash';

export default {
  name: 'Shipping',
  components: {
    SfHeading,
    SfInput,
    SfButton,
    SfSelect,
    SfCheckbox,
    AddressPicker,
    ValidationProvider,
    ValidationObserver,
    SfLoader,
    SfRadio,
    SfTextarea,
    VsfShippingProvider: () =>
      import('~/components/Checkout/VsfShippingProvider'),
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
    //   message: 'Phone format is not correct',
    // });
    extend('regex', {
      ...required,
      message: 'Phone number is required',
    });
  },

  mounted() {
    this.handleTrackViewItem();
  },

  setup() {
    const router = useRouter();
    const isFormSubmitted = ref(false);
    const isSaveAddressSelected = ref(false);
    const isCopyToBillingSelected = ref(true);
    const authorityToLeave = ref(null);
    const continueToBilling = ref(false);
    const loadingStates = ref(false);
    const defaultSelected = ref(undefined);

    const buttonText = ref(null);
    const { $spree, $toast } = useVSFContext();
    const { countries, states, load: loadCountries, loadStates } = useCountry();
    const { load: loadShipments } = useShippingProvider();
    const {
      shipping: checkoutShippingAddress,
      load,
      save,
      loading,
      error: shippingError,
    } = useShipping();
    const {
      shipping: savedAddresses,
      load: loadSavedAddresses,
      addAddress,
    } = useUserShipping();
    // const savedAddresses = computed(() =>
    //   userShippingGetters.getAddresses(shippingsavedAddresses.value)
    // );
    const { isAuthenticated } = useUser();
    const context = useVSFContext();
    const billing = useBilling();
    let form = ref({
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
    });

    const selectedSavedAddressId = ref(undefined);
    const specialInstructions=ref({special_instructions:""});

    // const authorityToLeaveChanged = (value) => {
    //   authorityToLeave.value = value;
    //   if (authorityToLeave.value == 'falseValue') {
    //     form.value.authority_to_leave = false;
    //   } else {
    //     form.value.authority_to_leave = true;
    //   }
    // };

    const sameBillingAddress = computed(() => {
      // if (isCopyToBillingSelected.value == false) {
      //   authorityToLeaveChanged('falseValue');
      // }
    });

    const selectedSavedAddress = computed(() => {
      if (!selectedSavedAddressId.value) {
        return undefined;
      }

      return savedAddresses.value.addresses.find(
        (e) => e._id === selectedSavedAddressId.value
      );
    });

    const getDefaultSelected = computed( () => {
      if(savedAddresses.value?.addresses){
        selectedSavedAddressId.vlaue =  savedAddresses.value?.addresses[0]._id;
      }
   });

    const getBackToShippingDetails = () => {
      if (isFormSubmitted.value) {
        isFormSubmitted.value = !isFormSubmitted;
      }
    };
    const isStateRequired = computed(
      () =>
        form.value.country &&
        countries.value.find((e) => e.key === form.value.country).stateRequired
    );

    const trackEvent = (eventName, eventData) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...eventData
      });
    };

    const handleTrackViewItem = async () => {
      const cart = await $spree.api.getCart();
      const allProducts = [];

      if (cart && cart.lineItems) {
        cart.lineItems.forEach((item) => {
          const product = {
            id: item.id,
            name: item.productName,
            variant: item.options?.colour,
            size: item.options?.size,
            price: item.club_price,
            quantity: item?.qty
          };

          allProducts.push(product);
        });
      }

      trackEvent('beginCheckout', {
        ecommerce: {
          currencyCode: cart?.currency,
          checkout: {
            actionField: { step: 'go to checkout' },
            products: allProducts
          }
        }
      });
    };

    const handleFormSubmit = async () => {
      loading.value = true;
      if (!isAuthenticated.value) {
        await context.$spree.api.saveGuestCheckoutEmail(form.value.email);
      }

      let shippingAddress =
        isAuthenticated.value && selectedSavedAddress.value
          ? selectedSavedAddress.value
          : form.value;

      shippingAddress.authority_to_leave = form.value.authority_to_leave;

      await save({ shippingDetails: shippingAddress });
      // if(specialInstructions.value.special_instructions != ""){
      //  let instructionResponse= await context.$spree.api.saveShippingInstructions(specialInstructions.value);
      //  if(instructionResponse && instructionResponse.summary){
      //   $toast.error(instructionResponse.summary, { duration: 5000 });
      //   return true;
      //  }
      // }

      if (shippingError?.value?.save?.message) {
        let errorMessage = shippingError?.value?.save?.message;
        let crossIcon = ' <span class="error-toast" onClick="this.parentElement.remove()"> x </span>';
        $toast.error(errorMessage + crossIcon, { duration: 30000 });
        shippingError.value.save = null;
        return false;
      }
      if (isCopyToBillingSelected.value) {
        buttonText.value = context.app.i18n.t(
          'pages.checkout.shipping.button_continue_to_payment_label'
        );
        await billing.save({ billingDetails: shippingAddress });
      } else {
        buttonText.value = context.app.i18n.t(
          'pages.checkout.shipping.button_continue_to_billing_label'
        );
      }

      if (isSaveAddressSelected.value) {
        await addAddress({ address: shippingAddress });
      }

      isFormSubmitted.value = true;
    };

    const isEqualAddress = (a, b) => {
      const aWithoutId = _.omit(a, ['_id']);
      const bWithoutId = _.omit(b, ['_id']);
      return _.isEqual(aWithoutId, bWithoutId);
    };

    const populateSelectedAddressId = () => {
      if (checkoutShippingAddress.value && savedAddresses.value?.addresses) {
        selectedSavedAddressId.value = savedAddresses.value.addresses.find(
          (e) => isEqualAddress(e, checkoutShippingAddress.value)
        )?._id || savedAddresses.value?.addresses?.[0]?._id || undefined;
      }
    };
    const updateBillingStatus = (status) => {
      continueToBilling.value = status;
    };

    const routeToBillingOrPayment = () => {
      continueToBilling.value = true;
      if (isCopyToBillingSelected.value) {
        router.push(context.app.localePath('/checkout/payment'));
      } else {
        router.push(context.app.localePath('/checkout/billing'));
      }
    };

    // onMounted(() => {
    //     form.value = {
    //       email: '',
    //       firstName: '',
    //       lastName: '',
    //       company:'',
    //       addressLine1: '',
    //       addressLine2: '',
    //       city: '',
    //       state: '',
    //       country: 'AU',
    //       postalCode: '',
    //       phone: null,
    //       authority_to_leave: false,
    //     };
    // });

    onMounted(async () => {
      continueToBilling.value = true;
      await load();
      await loadSavedAddresses();
      populateSelectedAddressId();
      await loadCountries();
      // await loadShipments();

      if (form.value.country) {
        loadingStates.value = true;
        form.value.state = null;
        states.value = [];
        await loadStates(form.value.country);
        loadingStates.value = false;
      }
      if (checkoutShippingAddress.value && checkoutShippingAddress.value?._id) {
        form.value = _.omit(checkoutShippingAddress.value, ['_id']);
      }

      continueToBilling.value = false;
      // authorityToLeaveChanged('falseValue');
    });

    // onSSR(async () => {
    //   await load();
    //   await loadSavedAddresses();
    //   await loadCountries();

    //   if (form.value.country) {
    //     loadingStates.value = true;
    //     form.value.state = null;
    //     states.value = [];
    //     await loadStates(form.value.country);
    //     loadingStates.value = false;
    //   }

    //   if (checkoutShippingAddress.value) {
    //     form.value = _.omit(checkoutShippingAddress.value, ['_id']);
    //   }

    //   populateSelectedAddressId();
    // });

    watch(
      () => form.value.country,
      async (newValue, oldValue) => {
        if (newValue !== oldValue) {
          loadingStates.value = true;
          form.value.state = null;
          states.value = [];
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

    const validateEmail = async (email) => {
      try {
        await NeverbounceValidateEmail(email);
      } catch (error) {
        console.error(error);
      }
    };

    return {
      router,
      loading,
      isFormSubmitted,
      isSaveAddressSelected,
      isAuthenticated,
      isStateRequired,
      form,
      countries,
      states,
      savedAddresses,
      selectedSavedAddressId,
      checkoutShippingAddress,
      handleFormSubmit,
      isCopyToBillingSelected,
      getBackToShippingDetails,
      routeToBillingOrPayment,
      buttonText,
      continueToBilling,
      updateBillingStatus,
      loadingStates,
      // authorityToLeave,
      // authorityToLeaveChanged,
      sameBillingAddress,
      // specialInstructions,
      defaultSelected:getDefaultSelected,
      getFormClear,
      handleTrackViewItem,
      trackEvent,
      validateEmail
    };
  },
};
</script>

<style lang="scss" scoped>
.form {
  --button-width: 100%;

  &__select {
    display: flex;
    align-items: center;
    flex-direction: column;
    --select-option-font-size: var(--font-size--lg);

    ::v-deep .sf-select__dropdown {
      font-size: var(--font-size--lg);
      margin: 0;
      font-family: var(--font-family--secondary);
      font-weight: var(--font-weight--normal);
    }
  }

  .form {
    &__select {
      flex-wrap: initial;
    }
  }

  @include for-desktop {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    --button-width: auto;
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

  &__action {
    margin-bottom: var(--spacer-sm);
    &:last-child {
      margin-bottom: 0;
    }
    @include for-desktop {
      flex: 0 0 100%;
      display: flex;
    }
  }

  &__action-button {
    &--secondary {
      @include for-desktop {
        order: -1;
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
      color: var(--c-white);
    }

    @include for-desktop {
      margin: 0 var(--spacer-xl) 0 0;
    }
  }

  &__save-address {
    margin: 0 0 var(--spacer-sm) 0;
    --checkbox-font-family: var(--font-family--secondary);
  }
}

.shipping {
  &__label {
    display: flex;
    justify-content: space-between;
  }

  &__description {
    --radio-description-margin: 0;
    --radio-description-font-size: var(--font-xs);
  }
}

.title {
  margin: var(--spacer-xl) 0 var(--spacer-base) 0;
}

.disable-input {
  --input-border-color: var(--c-text-disabled);
  --input-color: var(--c-text-disabled);
  -webkit-text-fill-color: var(--c-text-disabled);
}

.disable-dropdown {
  color: var(--c-text-disabled);
  --select-dropdown-border-color: var(--c-text-disabled);
  --select-label-color: var(--c-text-disabled);
  --select-dropdown-color: var(--c-text-disabled);
}
</style>
