<template>
    <div>
        <form class="form">
            <div class="sf-property--full-width">
                <SfInput value="" label="Name on Card *" name="name" type="text" valid
                    errorMessage="Error message here." :required="false" :disabled="false" :hasShowPassword="false"
                    placeholder="" />
            </div>
            <div class="sf-property--full-width">
                <SfInput value="" label="Card Number *" name="name" type="text" valid errorMessage="Error message here."
                    :required="false" :disabled="false" :hasShowPassword="false" placeholder="" />
            </div>
            <div class="sf-property--full-width sf-d-flex">
                <div class="sf-property--half-width">
                    <SfInput value="" label="Expiration Date *" name="name" type="text" valid
                        errorMessage="Error message here." :required="false" :disabled="false" :hasShowPassword="false"
                        placeholder="" />
                </div>
                <div class="sf-property--half-width">
                    <SfInput value="" label="CVV *" name="name" type="text" valid errorMessage="Error message here."
                        :required="false" :disabled="false" :hasShowPassword="false" placeholder="" />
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
            <div class="form__action">
                <SfButton type="submit">Save and Continue</SfButton>
            </div>
        </form>
    </div>
</template>

<script>
import { SfInput, SfButton } from '@storefront-ui/vue';
import { onMounted, ref, computed } from '@nuxtjs/composition-api';
import { useCart, cartGetters, useWishlist } from '@vue-storefront/spree';
import { useVSFContext } from '@vue-storefront/core';
export default {
    name: 'Eway',
    components: {
        SfButton,
        SfInput
    },
    props: {
    method: {
      type: Object,
      default: () => { }
    }
  },
    setup(props, { emit }, client, config) {
    const { cart, removeItem, updateItemQty, loading } = useCart();
    const products = computed(() => cartGetters.getItems(cart.value));
    const totals = computed(() => cartGetters.getTotals(cart.value));
    const totalItems = computed(() => cartGetters.getTotalItems(cart.value));
    const currency = computed(() => cartGetters.cartCurrency(cart.value));
    const methodId = props.method.id;

    const { $spree } = useVSFContext();

    const payload = {
          // eslint-disable-next-line camelcase
          gateway_payment_profile_id: methodId,
          number: '4111111111111111',
          month: '12',
          year: '30',
          name: 'John Doe'
        };

        const savePayment = async () => {
                    try {
                      await $spree.api.savePaymentMethod(methodId, payload);
                      const isPaymentReady = true
                  emit('change:payment', { isPaymentReady, savePayment });
                    } catch (e) {
                      Logger.error(e);
                    }

                  }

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
        //         console.log('Payment successful! ID: ' + response.get('TransactionID'));
        //     }
        // });
        return{
            savePayment
        }
    }
}
</script>
<style lang="scss" scoped>
.form {
    padding: var(--spacer-sm) 0;

    .sf-d-flex {
        display: flex;

        .sf-property--half-width {
            width: 48%;
            padding: var(--spacer-sm) 0 var(--spacer-xs) 0;
        }
    }
}

@media (max-width: 767px) {
    .form {
        .sf-d-flex {
            flex-direction: column;

            .sf-property--half-width {
                width: 100%;
                padding: 0;
            }
        }
    }
}
</style>