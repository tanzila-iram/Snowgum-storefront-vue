<template>
  <div>
    <form class="form">
      <div class="sf-property--full-width">
        <SfInput
          value=""
          label="Name on Card *"
          name="name"
          type="text"
          valid
          v-model="form.card_name"
          errorMessage="Error message here."
          :required="false"
          :disabled="false"
          :hasShowPassword="false"
          placeholder=""
        />
      </div>
      <div class="sf-property--full-width">
        <SfInput
          value=""
          label="Card Number *"
          name="card_number"
          type="text"
          valid
          errorMessage="Error message here."
          v-model="form.card_number"
          v-on:keyup="() => cc_format()"
          :required="false"
          :disabled="false"
          :hasShowPassword="false"
          placeholder=""
        />
      </div>
      <div class="sf-property--full-width sf-d-grid">
        <div class="sf-property--half-width">
          <!-- <SfInput value="" label="Expiration Date *" name="exp_date" type="text" valid
                        errorMessage="Error message here." :required="false" :disabled="false" :hasShowPassword="false"
                        placeholder="" /> -->
          <SfSelect
            v-e2e="'size-select'"
            v-if="options.month"
            :value="form.exp_month"
            label="Expiration Month"
            class="sf-select--underlined"
            :required="true"
          >
            <SfSelectOption
              v-for="month in options.month"
              :key="month"
              :value="month"
            >
              {{ month }}
            </SfSelectOption>
          </SfSelect>
        </div>
        <div class="sf-property--half-width">
          <!-- <SfInput value="" label="Expiration Date *" name="exp_date" type="text" valid
                        errorMessage="Error message here." :required="false" :disabled="false" :hasShowPassword="false"
                        placeholder="" /> -->
          <SfSelect
            v-e2e="'size-select'"
            v-if="options.year"
            :value="form.exp_year"
            label="Expiration Year"
            class="sf-select--underlined"
            :required="true"
          >
            <SfSelectOption
              v-for="year in options.year"
              :key="year"
              :value="year"
            >
              {{ year }}
            </SfSelectOption>
          </SfSelect>
        </div>
        <!-- <div class="sf-property--half-width">
                    <SfInput value="" label="Expiration Date *" name="exp_date" type="text" valid
                        errorMessage="Error message here." :required="false" :disabled="false" :hasShowPassword="false"
                        placeholder="" />
                </div> -->
        <div class="sf-property--half-width">
          <SfInput
            value=""
            label="CVV *"
            name="cvv"
            type="text"
            valid
            errorMessage="Error message here."
            v-model="form.cvv"
            :required="false"
            :disabled="false"
            :hasShowPassword="false"
            placeholder=""
          />
        </div>
      </div>
      <!-- <div class="sf-property--full-width">
                <SfInput
                    value=""
                    label="Coupon Code"
                    name="name"
                    type="text"
                    valid
                    errorMessage="Error message here."
                    :required="false"
                    :disabled="false"
                    :hasShowPassword="false"
                    placeholder=""
                />
            </div> -->
      <!-- <div class="form__action">
                <SfButton type="submit">Save and Continue</SfButton>
            </div> -->
    </form>
  </div>
</template>

<script>
import { SfInput, SfButton, SfSelect } from '@storefront-ui/vue';
import { onMounted, ref, computed } from '@nuxtjs/composition-api';
import { useCart, cartGetters, useWishlist } from '@vue-storefront/spree';
import { useVSFContext } from '@vue-storefront/core';
export default {
  name: 'Eway',
  components: {
    SfButton,
    SfInput,
    SfSelect,
  },
  props: {
    method: {
      type: Object,
      default: () => {},
    },
  },
  setup(props, { emit }, client, config) {
    const { cart, removeItem, updateItemQty, loading } = useCart();
    const products = computed(() => cartGetters.getItems(cart.value));
    const totals = computed(() => cartGetters.getTotals(cart.value));
    const totalItems = computed(() => cartGetters.getTotalItems(cart.value));
    const currency = computed(() => cartGetters.cartCurrency(cart.value));
    const methodId = props.method.id;

    const options = ref({
      month: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      year: [
        2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033,
        2034, 2035, 2036, 2037, 2038, 2039, 2040,
      ],
    });

    const form = ref({
      card_number: '',
      card_name: '',
      exp_month: '',
      exp_year: '',
      cvv: '',
    });

    const errors = ref({
      date: '',
    });

    const { $spree } = useVSFContext();

    // const updateFilter =(update,type) =>{
    //     if(type == "Month"){
    //         console.log(update," this is update")
    //         // form.value.exp_month=update;
    //     }
    // }

    const validateDate = () => {
      var today, someday;
      var exMonth = form.value.exp_month;
      var exYear = form.value.exp_year;
      today = new Date();
      someday = new Date();
      someday.setFullYear(exYear, exMonth, 1);

      if (someday < today) {
        errors.value.date =
          "The expiry date is before today's date. Please select a valid expiry date";
      }
    };

    const cc_format = () => {
      var value = form.value.card_number;
      var v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
      var matches = v.match(/\d{4,16}/g);
      var match = (matches && matches[0]) || '';
      var parts = [];
      var final_value = '';
      var i, len;
      for (i = 0, len = match.length; i < len; i += 4) {
        parts.push(match.substring(i, i + 4));
      }

      if (parts.length) {
        final_value = parts.join(' ');
      } else {
        final_value = value;
      }
      form.value.card_number = final_value;
    };
    const getCardType = () => {
      let number = form.value.card_number;
      let re = new RegExp('^4');
      if (number.match(re) != null) return 'visa';

      re = new RegExp('^(34|37)');
      if (number.match(re) != null) return 'amex';

      re = new RegExp('^5[1-5]');
      if (number.match(re) != null) return 'mastercard';

      re = new RegExp('^6011');
      if (number.match(re) != null) return 'discover';

      re = new RegExp('^9792');
      if (number.match(re) != null) return 'troy';

      return 'visa'; // default type
    };

    const payload = {
      // eslint-disable-next-line camelcase
      gateway_payment_profile_id: methodId,
      number: '4111111111111111',
      month: '12',
      year: '30',
      name: 'John Doe',
    };

    const savePayment = async () => {
      try {
        await $spree.api.savePaymentMethod(methodId, payload);
        const isPaymentReady = true;
        emit('change:payment', { isPaymentReady, savePayment });
      } catch (e) {
        Logger.error(e);
      }
    };

    // onMounted(()=>{
    // var key = '60CF3Ce97nRS1Z1Wp5m9kMmzHHEh8Rkuj31QCtVxjPWGYA9FymyqsK0Enm1P6mHJf0THbR',
    //     password = 'API-P4ss',
    //     endpoint = 'sandbox';
    // var client = rapid.createClient(key, password, endpoint);
    // })

    // client.createTransaction(rapid.Enum.Method.DIRECT, {
    //     "Customer": {
    //         "CardDetails": {
    //             "Name": "John Smith",
    //             "Number": "4444333322221111",
    //             "ExpiryMonth": "12",
    //             "ExpiryYear": "25",
    //             "CVN": "123"
    //         }
    //     },
    //     "Payment": {
    //         "TotalAmount": 1000
    //     },
    //     "TransactionType": "Purchase"
    // }).then(function (response) {
    //     if (response.get('TransactionStatus')) {
    //
    //     }
    // });
    return {
      savePayment,
      form,
      options,
      cc_format,
      errors,
      validateDate,
    };
  },
};
</script>
<style lang="scss" scoped>
.form {
  padding: var(--spacer-sm) 0;
  .sf-d-grid {
    display: grid;
    grid-template-columns: 33.33% 33.33% 33.33%;
    gap: 10px;
  }
}
@media (max-width: 575px) {
  .form {
    .sf-d-grid {
      display: flex;
      gap: 0;
      flex-direction: column;
    }
  }
}
</style>
