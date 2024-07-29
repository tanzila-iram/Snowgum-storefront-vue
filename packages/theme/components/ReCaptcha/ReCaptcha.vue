<!-- ReCaptcha.vue -->
<template>
  <div>
    <div ref="recaptcha" @change="onRecaptchaChange"></div>
    <span v-if="error" style="color: red;">{{ error }}</span>
  </div>
</template>

<script>

import axios from 'axios';
import { useCart } from '@vue-storefront/spree';
import { useVSFContext } from '@vue-storefront/core';

export default {
  name: 'ReCaptchaVue',
  data() {
    return {
      recaptchaInstance: null,
      error: ''
    };
  },
  mounted() {
    this.recaptchaInstance = window.grecaptcha;
    this.recaptchaInstance.ready(() => {
      this.recaptchaInstance.render(this.$refs.recaptcha, {
        sitekey: '6LckmwEqAAAAADvjftmg1eTJbcmdL5c0qgrZO9Tj',
        callback: this.onRecaptchaChange,
        'expired-callback': this.onRecaptchaExpired,
        'error-callback': this.onRecaptchaError
      });
    });
  },

  methods: {
    async onRecaptchaChange(token) {
      try {
        const backendUrl = await this.$spree.api.getBackendUrl();
        const url = `${backendUrl}/api/v2/storefront/checkout/recaptcha_verify`;
        const response = await axios.post(
          url,
          { recaptcha_token: token },
          {
            headers: {
              'Content-Type': 'application/vnd.api+json',
              'X-Spree-Order-Token': this.orderToken
            }
          }
        );

        if (response.data.success) {
          this.$emit('captcha-success', token);
        } else {
          this.error = 'reCAPTCHA verification failed. Please try again.';
        }
      } catch (error) {
        this.error = error.response.data.error;
      }
    },
    onRecaptchaExpired() {
      this.$emit('captcha-expired');
    },
    onRecaptchaError() {
      this.error = 'An error occurred with reCAPTCHA. Please try again.';
      this.$emit('captcha-error');
    }
  },
  setup() {
    const { $spree } = useVSFContext();
    const { cart } = useCart();
    const orderToken = cart.value.token;

    return {
      $spree,
      cart,
      orderToken
    };
  }
};
</script>
