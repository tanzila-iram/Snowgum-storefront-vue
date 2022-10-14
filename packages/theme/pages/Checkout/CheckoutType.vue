<template lang="">
  <div class="cus-content-container">
    <div class="cus-checkout-type">
      <div class="w-50 border-right">
        <form class="form" @submit.prevent="handleLogin">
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
              <SfButton type="submit" @click.prevent="toggleSignupModal()">
                {{ $t('components.login_modal.register_today') }}
              </SfButton>
              <p>
                {{ $t('components.login_modal.no_account') }}
              </p>
            </div>
            <div class="action_guest">
              <SfInput
                v-model="guestEmail"
                label="Email"
                name="guestEmail"
                class="form__element form__element--full form__element--full-even"
                required
                :valid="emailBlur || validEmail(guestEmail)"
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
import { SfInput, SfButton } from '@storefront-ui/vue';
import { useUser, useForgotPassword } from '@vue-storefront/spree';
import { ref, watch, reactive, computed } from '@nuxtjs/composition-api';
import { useUiState } from '~/composables';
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
      submitted: false,
      guestEmail: ''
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
  },
  setup() {
    const { toggleSignupModal } = useUiState();
    const { register, login, loading, error: userError } = useUser();
    const form = ref({});
    const error = reactive({
      login: null,
      register: null
    });

    console.log(useUiState(), 'sdsdsdsdsd');

    const resetErrorValues = () => {
      error.login = null;
      error.register = null;
    };

    const handleForm = (fn) => async () => {
      resetErrorValues();
      await fn({ user: form.value });

      const hasUserErrors = userError.value.register || userError.value.login;

      if (hasUserErrors) {
        error.login = userError.value.login?.message;
        error.register = userError.value.register?.message;
        return;
      }
    };

    const handleLogin = () => {
      console.log(this.email, this, password, form, 'dataaaaaaaa');
    };
    // const handleLogin = async () => handleForm(login)();

    return {
      handleLogin,
      toggleSignupModal,
      loading
    };
  }
};
</script>

<style lang="scss" scoped></style>
