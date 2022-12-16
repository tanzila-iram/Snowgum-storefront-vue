<template>
  <div ref="paypal" id="pay"></div>
</template>
<script>
import { onMounted, ref, computed } from '@nuxtjs/composition-api';
import { useCart, cartGetters, useWishlist } from '@vue-storefront/spree';
import { useVSFContext } from '@vue-storefront/core';
import { loadScript } from '@paypal/paypal-js';
export default {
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
    const {
      wishlist,
      addItem: addItemToWishlist,
      isInWishlist
    } = useWishlist();
    const isWishlistDisabled = computed(() =>
      wishlistGetters.isWishlistDisabled(wishlist.value)
    );

    const { $spree } = useVSFContext();
    const paypal = ref(null);
    onMounted(async () => {
      loadScript({
        'client-id': 'test',
        currency: currency.value
      })
        .then((paypal) => {
          paypal
            .Buttons({
              style: {
                layout: 'horizontal',
                color: 'gold',
                shape: 'rect',
                label: 'paypal'
              },

              // Sets up the transaction when a payment button is clicked
              createOrder: (data, actions) => {
                return actions.order.create({
                  purchase_units: [
                    {
                      amount: {
                        value: totals.value.total // Can also reference a variable or function
                      }
                    }
                  ]
                });
              },
              // Finalize the transaction after payer approval
              onApprove: async (data, actions) => {
                return actions.order.capture().then(function (orderData) {
                  // Successful capture! For dev/demo purposes:

                  const savePayment = async () => {
                    try {
                      await $spree.api.savePaymentMethod(methodId, orderData.id, orderData.purchase_units[0]?.amount?.value);
                    } catch (e) {
                      Logger.error(e);
                    }

                  }
                  console.log(
                    'Capture result',
                    orderData,
                    JSON.stringify(orderData, null, 2)
                  );
                  const transaction =
                    orderData.purchase_units[0].payments.captures[0];
                  alert(
                    `Transaction ${transaction?.status}: ${transaction.id}\n\nSee console for all available details`
                  );
                  const isPaymentReady = true
                  emit('change:payment', { isPaymentReady, savePayment });
                  // When ready to go live, remove the alert and show a success message within this page. For example:
                  // const element = document.getElementById('paypal-button-container');
                  // element.innerHTML = '<h3>Thank you for your payment!</h3>';
                  // Or go to another URL:  actions.redirect('thank_you.html');
                });
              },
              onError: function () {
                return (err) => {
                  console.error(err)
                  alert('Failed to complete payment.')
                  // window.location.href = '/your-error-page-here'
                }
              },
            })
            .render('#pay')
            .catch((error) => {
              console.error('failed to render the PayPal Buttons', error);
            });
        })
        .catch((error) => {
          console.error('failed to load the PayPal JS SDK script', error);
        });
    });
    return {
      paypal
    };
  }
};
</script>
