<template>
  <div>
    <form v-if="ewayAuth"  class="form form-eway">
      <div class="sf-property--full-width">
        <SfInput
          value=""
          label="Name on Card"
          name="name"
          type="text"
          valid
          v-model="form.card_name"
          errorMessage="Error message here."
          :required="true"
          :disabled="formIsDisable"
          :hasShowPassword="false"
          placeholder="XXX XXX XXX"
          @input="() => checkIfReady()"
        />
      </div>
      <!-- v-on:keyup="(card) => cc_format(card)" -->
      <div class="sf-property--full-width">
        <SfInput
          value=""
          label="Card Number"
          name="card_number"
          type="text"
          valid
          errorMessage="Error message here."
          v-model="form.card_number"
      
          @input="() => cc_format()"
          :required="true"
          :disabled="formIsDisable"
          :hasShowPassword="false"
          placeholder=".... .... .... ...."
        />
      </div>
      <div class="sf-property--full-width sf-d-grid">
        <div
          class="sf-property--half-width"
          :class="errors.date == true ? 'error-reported' : ''"
        >
          <SfSelect
            v-e2e="'size-select'"
            v-if="options.month"
            v-model="form.exp_month"
            label="Expiration Month"
            class="sf-select--underlined"
            :required="true"
            @input="() => validateDate()"
            placeholder="MM"
            :disabled="formIsDisable"
          >
            <SfSelectOption
              v-for="month in options.month"
              :key="month.value"
              :value="month.value"
            >
              {{ month.show }}
            </SfSelectOption>
          </SfSelect>
        </div>
        <div
          class="sf-property--half-width"
          :class="errors.date == true ? 'error-reported' : ''"
        >
          <SfSelect
            v-e2e="'size-select'"
            v-if="options.year"
            v-model="form.exp_year"
            label="Expiration Year"
            class="sf-select--underlined"
            :required="true"
            @input="() => validateDate()"
            placeholder="YYYY"
            :disabled="formIsDisable"
          >
            <SfSelectOption
              v-for="year in options.year"
              :key="year.value"
              :value="year.value"
            >
              {{ year.show }}
            </SfSelectOption>
          </SfSelect>
        </div>

        <div class="sf-property--half-width">
          <SfInput
            value=""
            label="CVV"
            name="cvv"
            type="text"
            valid
            errorMessage="Error message here."
            @input="(cvv) => cvv_format()"
            v-model="form.cvv"
            :required="true"
            placeholder="..."
            :disabled="formIsDisable"
          />
        </div>
      </div>
    </form>
    <div v-else>Auth not found</div>
  </div>
</template>
<!-- <script src="https://secure.ewaypayments.com/scripts/eCrypt.min.js"></script> -->
<script>
import { SfInput, SfButton, SfSelect } from '@storefront-ui/vue';
import { onMounted, ref, computed,useRouter } from '@nuxtjs/composition-api';
import { useCart, cartGetters, useWishlist,orderGetters ,useMakeOrder} from '@vue-storefront/spree';
import { useVSFContext, Logger } from '@vue-storefront/core';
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
  setup(props, { emit,root }, client, config) {
    const { cart, removeItem, updateItemQty, loading,setCart } = useCart();
    // const products = computed(() => cartGetters.getItems(cart.value));
    // const totals = computed(() => cartGetters.getTotals(cart.value));
    // const totalItems = computed(() => cartGetters.getTotalItems(cart.value));
    // const currency = computed(() => cartGetters.cartCurrency(cart.value));

    const formIsDisable=ref(false);

    const ewayAuth=ref("");
    onMounted(async () => {
       ewayAuth.value = await $spree.api.getEwayAuth();
    })

    const { make, error: makeError } = useMakeOrder();
    const methodId = props.method.id;
    const router = useRouter();

    const options = ref({
      month: [
        {show:"01",value:1},
        {show:"02",value:2},
        {show:"03",value:3},
        {show:"04",value:4},
        {show:"05",value:5},
        {show:"06",value:6},
        {show:"07",value:7},
        {show:"08",value:8},
        {show:"09",value:9},
        {show:"10",value:10},
        {show:"11",value:11},
        {show:"12",value:12}
    ],
      year: [
        { show: 2022, value: 22 },
        { show: 2023, value: 23 },
        { show: 2024, value: 24 },
        { show: 2025, value: 25 },
        { show: 2026, value: 26 },
        { show: 2027, value: 27 },
        { show: 2028, value: 28 },
        { show: 2029, value: 29 },
        { show: 2030, value: 30 },
        { show: 2031, value: 31 },
        { show: 2032, value: 32 },
        { show: 2033, value: 33 },
        { show: 2034, value: 34 },
        { show: 2035, value: 35 },
        { show: 2036, value: 36 },
        { show: 2037, value: 37 },
        { show: 2038, value: 38 },
        { show: 2039, value: 39 },
        { show: 2040, value: 40 },
      ],
    });

    const form = ref({
      card_number: '',
      real_number: '',
      card_name: '',
      exp_month: '',
      exp_year: '',
      cvv: '',
      real_cvv:'',
      cc_type: '',
    });

    const errors = ref({
      date: false,
    });

    const jQuery = require('jquery');

    const { $spree, $toast } = useVSFContext();

  

    const validateDate = () => {
      const d = new Date();
        let year = (d.getFullYear()+"").substr(2);
        let month=d.getMonth();
        month=month+1;
        if(year > form.value.exp_year){
          errors.value.date=true;
        }else if(year == form.value.exp_year){
          if(form.value.exp_month <= month){
            errors.value.date=true;
          }else{
            errors.value.date=false;
          }
        }else{
            errors.value.date=false;
          }

          checkIfReady();
  }
    const cvv_format = () => {
      // var MyCode = cvv.keyCode;
      // if (MyCode !== 8 && MyCode !== 46) {
        var inputValue = form.value.cvv;
        var length = inputValue.length;
        var finalVal;
        if (length > 3 && jQuery.isNumeric(inputValue)) {
          var first3 = inputValue.slice(0, 3);
          form.value.cvv = first3;
          form.value.real_cvv=eCrypt.encryptValue(first3,ewayAuth.value);
        } else if (!jQuery.isNumeric(inputValue)) {
          form.value.cvv = inputValue.substring(0, inputValue.length - 1);
           finalVal=inputValue.substring(0, inputValue.length - 1);
          form.value.real_cvv=eCrypt.encryptValue(finalVal,ewayAuth.value);
        }else{
          finalVal=form.value.cvv;
          form.value.real_cvv=eCrypt.encryptValue(finalVal,ewayAuth.value);
        }
      // }
      checkIfReady();
    };
    const cc_format = () => {
      // var keyPressed = card.key;
      var value = form.value.card_number;
      var numberVal=value.replace(/\s/g, "");
      
      if (!jQuery.isNumeric(numberVal)) {
        form.value.card_number = value.substring(0, value.length - 1);
        form.value.real_number = eCrypt.encryptValue(numberVal,ewayAuth.value);
        getCardType();
        return false;
      }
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
      var finalNumber=final_value.replace(/\s/g, '');
      form.value.real_number = eCrypt.encryptValue(finalNumber,ewayAuth.value);
      getCardType();
    };
    const getCardType = () => {
      var creditCardType = require('credit-card-type');
      let number=form.value.card_number.replace(/\s/g, "");
      if (jQuery.isNumeric(number)) {
        var visaCards = creditCardType(number);
        form.value.cc_type = visaCards[0].type;
      } else {
        form.value.cc_type = '';
      }
      checkIfReady();
    };

    const checkIfReady = () => {
      console.log(form," this is form")
      let cvvValue=form.value.cvv.replace(/\s/g, "");
      let cardNumberValue=form.value.card_number.replace(/\s/g, "");
      let isPaymentReady = true;
      if (cardNumberValue.length < 16 || !jQuery.isNumeric(cardNumberValue)) {
        isPaymentReady = false;
      } else if (form.value.card_name == '') {
        isPaymentReady = false;
      } else if (form.value.cvv.length != 3 || !jQuery.isNumeric(cvvValue)) {
        isPaymentReady = false;
      } else if (form.value.cc_type == '') {
        isPaymentReady = false;
      } else {
        const d = new Date();
        let year = (d.getFullYear() + '').substr(2);
        let month = d.getMonth();
        month = month + 1;
        if (year > form.value.exp_year) {
          errors.value.date = true;
          isPaymentReady = false;
        } else if (year == form.value.exp_year) {
          if (form.value.exp_month <= month) {
            errors.value.date = true;
            isPaymentReady = false;
          } else {
            errors.value.date = false;
          }
        } else {
          errors.value.date = false;
        }
      }
      // const isPaymentReady = ev.complete && !ev.error;
      emit('change:payment', { isPaymentReady, savePayment });
    };

    const savePayment = async () => {
      try {
        formIsDisable.value=true;
        let cusMethodId=26;
        // methodId
        let myMonth=form.value.exp_month;
        if(form.value.exp_month <=9){
          myMonth="0"+myMonth
        }
        const payload = {
          payment_method_id: methodId,
          source_attributes:{
            cc_type: form.value.cc_type,
            number: form.value.real_number,
            month: myMonth,
            year: form.value.exp_year,
            name: form.value.card_name,
            verification_value: form.value.real_cvv,
          }
        };
        const results = await $spree.api.savePaymentMethodEway(methodId, payload);

       await MakeOrder();
       formIsDisable.value=false;
      } catch (e) {
        formIsDisable.value=false;
        Logger.error(e);
        const updatedCart = await $spree.api.getCart();
        setCart(updatedCart);
      }
    };

    const MakeOrder = async () => {
      const orderId = orderGetters.getId(cart.value);
      let myMonth=form.value.exp_month;
        if(form.value.exp_month <=9){
          myMonth="0"+myMonth
        }
      let expiry=myMonth+"/"+form.value.exp_year;
      let myPayload={
          card_params: {
          cc_type: form.value.cc_type,
          number: form.value.real_number,
          expiry: expiry,
          verification_value: form.value.real_cvv
  }
}
    const myResults = await $spree.api.makeOrderEway(myPayload);

    if(myResults.error){
      Logger.error(myResults.error);
        $toast.error(myResults.error, {
          duration: 5000,
        });
        const updatedCart = await $spree.api.getCart();
        setCart(updatedCart);
       emit('change:payment', { isLoading:true });
       return;
    }
    if(myResults && myResults.summary){
      Logger.error(myResults.summary);
        $toast.error(myResults.summary, {
          duration: 5000,
        });
        const updatedCart = await $spree.api.getCart();
        setCart(updatedCart);
        emit('change:payment', { isLoading:true });
        return;
       }

      setCart({_id: 0, lineItems: []})
      router.push(root.localePath(`/checkout/thank-you?order=${orderId}`));
    };

    return {
      savePayment,
      form,
      options,
      cc_format,
      errors,
      validateDate,
      cvv_format,
      checkIfReady,
      formIsDisable,
      ewayAuth
    };
  },
};
</script>
<style lang="scss" scoped>
.form {
  padding: var(--spacer-sm) 0;

  .sf-d-grid {
    display: flex;
    gap: 20px;
  }
}

@media (max-width: 1023px) {
  .form {
    .sf-d-grid {
      gap: 0;
      flex-direction: column;
      .sf-property--half-width {
        padding: 0;
      }
    }
    .sf-select {
      &.is-selected {
        padding: 18px 0 0 0 !important;
        margin: 0;
      }
    }
    .sf-select__error-message {
      display: none;
    }
  }
}
</style>
