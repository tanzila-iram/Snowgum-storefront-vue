<!-- ReCaptcha.vue -->
<template>
  <div>
    <div ref="recaptcha" @change="onRecaptchaChange"></div>
    <span v-if="error" style="color: red;">{{ error }}</span>
  </div>
</template>

<script>
export default {
  name:"ReCaptchaVue",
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
    onRecaptchaChange(token) {
      this.$emit('captcha-success', token);
    }
  }
};
</script>
