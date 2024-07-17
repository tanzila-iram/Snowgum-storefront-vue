<template>
  <div>
    <div id="dropin-container"></div>
    <div ref="paypal" id="pay"></div>
  </div>
</template>
<script>
import { onMounted, ref, computed,useRouter } from '@nuxtjs/composition-api';
import {
  useCart,
  cartGetters,
  useWishlist,
  useMakeOrder,
  orderGetters,
} from '@vue-storefront/spree';
import { useVSFContext, Logger } from '@vue-storefront/core';
import { loadScript } from '@paypal/paypal-js';
export default {
  props: {
    method: {
      type: Object,
      default: () => {},
    },
  },
  setup(props, { emit,root }, client, config) {
    const { cart,setCart } = useCart();
    const router = useRouter();
    const totals = computed(() => cartGetters.getTotals(cart.value));
    const totalPayableAmount=computed(() => totals.value.balance);
    const brainTreeAuth=ref("");
    const isGuest = ref(false);
    
    if (typeof window !== 'undefined') {
      isGuest.value = !!sessionStorage.getItem('guest');
    }
    const areIntentsEnabled = computed(() => props.method.preferences?.intents);
    const methodId = props.method.id;
    const { make, error: makeError } = useMakeOrder();
    const {
      wishlist,
      addItem: addItemToWishlist,
      isInWishlist,
    } = useWishlist();
    const isWishlistDisabled = computed(() =>
      wishlistGetters.isWishlistDisabled(wishlist.value)
    );

    const { $spree,$toast } = useVSFContext();
    const paypal = ref(null);
    const proceedPayment = ref(false);

    function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
}


    onMounted(async () => {
      let authToken = await $spree.api.getBrainTreeAuth();
      // test token sandbox_rzxps2v4_nmcd7z7z7btnpyzb
      // let authToken = 'sandbox_rzxps2v4_nmcd7z7z7btnpyzb';
      brainTreeAuth.value=authToken;
      var submitButton = document.querySelector('#makePayment');
      var currencyValue=getCookie("vsf-spree-currency");
     if(!currencyValue){
      currencyValue="AUD";
     }
if(totalPayableAmount.value > 0){
      braintree.dropin.create(
        {
          authorization: brainTreeAuth.value,
          paymentOptionPriority: isGuest.value ? ['paypal'] : ['card', 'paypal'],
          paypal: {
            flow: 'vault',
            amount: totalPayableAmount.value,
            currency: currencyValue,
            buttonStyle: {
              layout: 'horizontal',
              color: 'gold',
              shape: 'rect',
              label: 'paypal',
            },
          },
          container: '#dropin-container',
        },
        function (clientErr, clientInstance) {

          const savePayment = async () => {
            const returnData = await clientInstance.requestPaymentMethod(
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
                    // const requiredPayload = {
                    //   gateway_payment_profile_id: payload.nonce,
                    //   number: payload.details.lastFour,
                    //   month: payload.details.expirationMonth,
                    //   year: payload.details.expirationYear,
                    //   name: payload.details.cardholderName,
                    // };
                    const requiredPayload = {
                      payment_method_id: methodId,
                      braintree_nonce: payload.nonce
                      // braintree_nonce: 'fake-valid-nonce'
                    }
          
                    const results = await $spree.api.savePaymentMethod(
                      methodId,
                      requiredPayload,
                      "brainTree"
                    );
                    
                  }
                } catch (e) {
                  Logger.error(e);
                }
                await MakeOrder();
              }
            );

          };
          // submitButton.addEventListener('click', savePayment)

          if (clientInstance.isPaymentMethodRequestable()) {
            // This will be true if you generated the client token
            // with a customer ID and there is a saved payment method
            // available to tokenize with that customer.
            submitButton.removeAttribute('disabled');
          }

          clientInstance.on('paymentMethodRequestable', function (event) {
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

          // Stop if there was a problem creating the client.
          // This could happen if there is a network error or if the authorization
          // is invalid.

          // console.log(clientInstance, '');
          if (clientErr) {
            console.error('Error creating client:', clientErr);
            return;
          }

        }
      );
}
    });

    const MakeOrder = async () => {
      const orderId = orderGetters.getId(cart.value);
      await make();
      if (makeError.value.make) {
        Logger.error(makeError.value.make);
        var myError="";
        if(makeError.value.make.message == "No payment found"){
           myError="Transaction Failed. Please check your card details carefully.";
        }else{
          myError=makeError.value.make.message;
        }
        $toast.error(myError, {
          duration: 5000,
        });
        const updatedCart = await $spree.api.getCart();
        setCart(updatedCart);
       let isLoading= true;
       emit('change:payment', { isLoading:true });
        return;
      }
      // let isLoading= true;
      //  emit('change:payment', { isLoading:true });
      //   return;
      router.push(root.localePath(`/checkout/thank-you?order=${orderId}`));
    };

    return {
      paypal,
    };
  },
};
</script>
