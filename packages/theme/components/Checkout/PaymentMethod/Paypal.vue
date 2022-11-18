<template>
  <div ref="paypal" id="pay"></div>
</template>
<script>
import { onMounted, ref, computed } from '@nuxtjs/composition-api';
import { useVSFContext } from '@vue-storefront/core';
import { loadScript } from '@paypal/paypal-js';
export default {
  props: {
    method: {
      type: Object,
      default: () => {}
    }
  },
  //   head() {
  //     return {
  //       script: [
  //         {
  //           src:
  //             'https://www.paypal.com/sdk/js?client-id=AQd4bpKeKAviFbEBam-CDn3xzv9PAJ9e3OWJCOVoGuUIstWmONH2.HEa'
  //         }
  //       ]
  //     };
  //   },
  setup(props, { emit }) {
    const { $spree } = useVSFContext();
    const paypal = ref(null);
    onMounted(async () => {
      loadScript({
        'client-id': 'test'
        //   'AeI1xg10duhzAappIz5Y7pTqSNxLFF-CBCb6K-6jtb7XHFCKxyZe50W8Vk2EN8hD2uR5urpv6JTtEWrW'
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
                        value: '77.44' // Can also reference a variable or function
                      }
                    }
                  ]
                });
              },
              // Finalize the transaction after payer approval
              onApprove: (data, actions) => {
                return actions.order.capture().then(function(orderData) {
                  // Successful capture! For dev/demo purposes:
                  console.log(
                    'Capture result',
                    orderData,
                    JSON.stringify(orderData, null, 2)
                  );
                  const transaction =
                    orderData.purchase_units[0].payments.captures[0];
                  alert(
                    `Transaction ${transaction.status}: ${transaction.id}\n\nSee console for all available details`
                  );
                  // When ready to go live, remove the alert and show a success message within this page. For example:
                  // const element = document.getElementById('paypal-button-container');
                  // element.innerHTML = '<h3>Thank you for your payment!</h3>';
                  // Or go to another URL:  actions.redirect('thank_you.html');
                });
              }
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
