<template lang="">
  <div class="cus-content-container">
    <div class="cus-checkout-type">
      <div class="w-50 border-right">
        <form class="form">
          <SfInput
            v-model="email"
            label="Email"
            name="email"
            class="form__element form__element--full form__element--full-even"
            required
            :valid="emailBlur || validEmail(email)"
            error-message="Please enter a valid email address."
            @blur="emailBlur = false"
          />
          <SfInput
            v-model="password"
            label="Password"
            name="password"
            type="password"
            class="form__element form__element--full form__element--full-even"
            required
            :valid="passwordBlur || validPassword(password)"
            error-message="Please enter a valid password."
            @blur="passwordBlur = false"
          />
          <div class="form__action">
            <SfButton type="submit" @click.prevent="submit">LOGIN</SfButton>
          </div>
          <div class="action">
            <SfButton class="sf-button--text">
              {{ $t('components.login_modal.forgotten_password') }}
            </SfButton>
          </div>
        </form>
      </div>
      <div class="w-50">
        <div class="cus-right-sec">
          <form class="form">
            <div class="action_register">
              <SfButton type="submit">
                {{ $t('components.login_modal.register_today') }}
              </SfButton>
              <p>
                {{ $t('components.login_modal.no_account') }}
              </p>
            </div>
            <div class="action_guest">
              <SfInput
                v-model="email"
                label="Email"
                name="email"
                class="form__element form__element--full form__element--full-even"
                required
                :valid="emailBlur || validEmail(email)"
                error-message="Please enter a valid email address."
                @blur="emailBlur = false"
              />
              <SfButton type="submit">
                CHECKOUT AS GUEST
              </SfButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CheckoutType'
};
</script>
<script>
import {
  SfInput,
  SfButton
} from '@storefront-ui/vue';
export default {
  name: 'Default',
  components: {
    SfButton,
    SfInput
  },
  data() {
    return {
      email: '',
      emailBlur: true,
      password: '',
      passwordBlur: true,
      submitted: false
    };
  },
  methods: {
    
    validEmail(email) {
      const regex = /(.+)@(.+){2,}\.(.+){2,}/;
      return regex.test(email.toLowerCase());
    },
    validPassword(password) {
      return !!password && password.length > 5;
    },
    submit() {
      if (this.valid) {
        this.submitted = true;
      }
    }
  }
};
</script>

<style lang="scss" scoped>

</style>
