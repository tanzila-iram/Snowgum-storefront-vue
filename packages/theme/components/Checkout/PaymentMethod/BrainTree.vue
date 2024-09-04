<template>
  <div>
    <div id="dropin-container"></div>
    <div ref="paypal" id="pay"></div>
    <div v-if="authMessage" class="auth-message">
      {{ authMessage }}
    </div>
  </div>
</template>

<script>
import { onMounted, ref, computed, useRouter } from '@nuxtjs/composition-api';
import {
  useCart,
  cartGetters,
  useMakeOrder,
  orderGetters
} from '@vue-storefront/spree';
import { useVSFContext, Logger } from '@vue-storefront/core';

export default {
  props: {
    method: {
      type: Object,
      default: () => {}
    }
  },
  setup(props, { emit, root }) {
    const { cart, setCart } = useCart();
    const router = useRouter();
    const totals = computed(() => cartGetters.getTotals(cart.value));
    const totalPayableAmount = computed(() => totals.value.balance);
    const authMessage = ref('');
    const { make, error: makeError } = useMakeOrder();
    const { $spree, $toast } = useVSFContext();
    const paypal = ref(null);
    const proceedPayment = ref(false);

    function getCookie(name) {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop().split(';').shift();
    }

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

    onMounted(async () => {
      // Get IP address
      let ipAddress = '';
      try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        ipAddress = data.ip;
      } catch (error) {
        Logger.error('Error fetching IP address:', error);
      }

      const authToken = await $spree.api.getBrainTreeAuth();
      const submitButton = document.querySelector('#makePayment');
      let currencyValue = getCookie('vsf-spree-currency');

      if (!currencyValue) {
        currencyValue = 'AUD';
      }

      if (totalPayableAmount.value > 0 && authToken.success) {
        braintree.dropin.create(
          {
            authorization: authToken.token,
            paymentOptionPriority: ['card', 'paypal'],
            paypal: {
              flow: 'vault',
              amount: totalPayableAmount.value,
              currency: currencyValue,
              buttonStyle: {
                layout: 'horizontal',
                color: 'gold',
                shape: 'rect',
                label: 'paypal'
              }
            },
            container: '#dropin-container',
            dataCollector: true
          },
          function (clientErr, clientInstance) {
            // Stop if there was a problem creating the client.
            // This could happen if there is a network error or if the authorization
            // is invalid.
            if (clientErr) {
              console.error('Error creating client:', clientErr);
              return;
            }

            const savePayment = async () => {
              const userCart = await $spree.api.getCart()
              const threeDSecureData = {
                threeDSecure: {
                  collectDeviceData: true,
                  email: userCart.email,
                  mobilePhoneNumber: userCart.address.billing.phone.replace(/[^0-9]/gm, ''), // Replace all non-numeric
                  billingAddress: {
                    givenName: userCart.address.billing.firstName,
                    surname: userCart.address.billing.lastName,
                    phoneNumber: userCart.address.billing.phone.replace(/[^0-9]/gm, ''), // Replace all non-numeric
                  },
                  additionalInformation: {
                    ipAddress: ipAddress
                  }
                }
              }
              
              await clientInstance.requestPaymentMethod(
                threeDSecureData,
                async function (err, payload) {
                  try {
                    if (err) {
                      // handle error
                      console.log(err);
                      proceedPayment.value = false;
                      return;
                    }

                    proceedPayment.value = true;

                    if (proceedPayment.value == true) {            
                      const methodId = props.method.id;
                      const requiredPayload = {
                        payment_method_id: methodId,
                        braintree_nonce: payload.nonce,
                        device_data: payload.deviceData,
                        ip_address: ipAddress
                      };
                      await $spree.api.savePaymentMethod(
                        methodId,
                        requiredPayload,
                        'brainTree'
                      );
                    }
                  } catch (e) {
                    Logger.error(e);
                  }

                  await MakeOrder();
                }
              );
            };

            if (clientInstance.isPaymentMethodRequestable()) {
              // This will be true if you generated the client token
              // with a customer ID and there is a saved payment method
              // available to tokenize with that customer.
              submitButton.removeAttribute('disabled');
            }

            clientInstance.on('paymentMethodRequestable', function () {
              // The type of Payment Method, e.g 'CreditCard', 'PayPalAccount'.
              // true if a customer has selected a payment method when paymentMethodRequestable fires
              const isPaymentReady = true;
              proceedPayment.value = false;
              emit('change:payment', { isPaymentReady, savePayment });
            });

            clientInstance.on('noPaymentMethodRequestable', function () {
              const isPaymentReady = false;
              proceedPayment.value = false;
              emit('change:payment', { isPaymentReady, savePayment });
            });
          }
        );
      } else if (!authToken.success) {
        // Advice on how to place message somewhere appropriate in place of dropin ui
        console.log(authToken.message);
        authMessage.value = authToken.message;
      }
    });

    return {
      authMessage,
      paypal
    };
  }
};
</script>
