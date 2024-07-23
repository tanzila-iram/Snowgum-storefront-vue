<template lang="">
  <div class="cus-content-container">
    <h5>Login or Join the Club to save <span>{{$n(club_price, 'currency')}}</span> on this order</h5>
    <div class="cus-checkout-type">
      <div class="w-50 border-right">
        <ValidationObserver v-slot="{ handleSubmit }" key="log-in">
          <form class="form" @submit.prevent="handleSubmit(handleLogin)">
            <ValidationProvider rules="required|email" v-slot="{ errors }">
              <SfInput
                type="email"
                id="email"
                v-model="form.username"
                label="Email"
                name="loginemail"
                class="form__element form__element--full form__element--full-even"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                @input="validateEmail(form.username)"
              />
              <!-- @blur="emailBlur = false" -->
              <!-- :valid="emailBlur || validEmail(form.username)" -->
            </ValidationProvider>
            <ValidationProvider rules="required" v-slot="{ errors }">
              <SfInput
                v-model="form.password"
                label="Password"
                name="password"
                type="password"
                class="form__element form__element--full form__element--full-even"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
              />
              <!-- :valid="passwordBlur || validPassword(form.password)" -->
            </ValidationProvider>
            <div class="sf-input__error-message user-pass-wrong" v-if="error.login">
              {{ error.login }}
            </div>
            <div class="form__action">
              <SfButton type="submit" :disabled="loading">
                <SfLoader :class="{ loader: loading }" :loading="loading">
                  <div>LOGIN</div>
                </SfLoader>
              </SfButton>
            </div>
          </form>
        </ValidationObserver>
        <div class="form">
          <div class="action">
            <SfButton class="sf-button--text" @click="toggleForgotPasswordModal">
              {{ $t('components.login_modal.forgotten_password') }}
            </SfButton>
          </div>
        </div>
      </div>
      <div class="w-50">
        <div class="cus-right-sec">
          <div class="form">
            <div class="action_register">
              <SfButton type="submit" @click.prevent="toggleSignupModal()">
                {{ $t('components.login_modal.register_today') }}
              </SfButton>
              <p>
                {{ $t('components.login_modal.no_account') }}
              </p>
            </div>
          </div>
          <ValidationObserver v-slot="{ handleSubmit }" key="log-in">
            <form class="form" @submit.prevent="handleSubmit(handleGuest)">
              <div class="action_guest">
                <ValidationProvider rules="required|email" v-slot="{ errors }">
                  <SfInput
                    type="email"
                    id="email"
                    v-model="guestEmail"
                    label="Email"
                    name="guestEmail"
                    class="form__element form__element--full form__element--full-even"
                    :valid="!errors[0]"
                    :errorMessage="errors[0]"
                    @input="validateEmail(guestEmail)"
                  />
                </ValidationProvider>
                <SfButton type="submit">
                  CHECKOUT AS GUEST
                </SfButton>
                <p>
                  {{ $t('components.login_modal.note_text') }}
                </p>
              </div>
            </form>
          </ValidationObserver>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// export default {
//   name: 'Login'
// };
</script>
<script>
import { SfInput, SfButton, SfLoader } from '@storefront-ui/vue';
import { useUser, useForgotPassword, useGuest, useCart  , cartGetters} from '@vue-storefront/spree';
import { ref, watch, reactive, computed,useRouter, onMounted} from '@nuxtjs/composition-api';
import { useUiState } from '~/composables';
import { ValidationProvider, ValidationObserver, extend } from 'vee-validate';
import NeverbounceValidateEmail from '../components/utils/NeverbounceValidateEmail'
export default {
  name: 'Login',
  components: {
    SfButton,
    SfInput,
    SfLoader,
    ValidationProvider,
    ValidationObserver
  },
  data() {
    return {
      loginemail: '',
      emailBlur: true,
      password: '',
      passwordBlur: true,
      submitted: false
    };
  },
  setup(props, { root }) {
    const router = useRouter();
    const { toggleSignupModal, toggleLoginModal, toggleForgotPasswordModal } = useUiState();
    const { login, loading, error: userError } = useUser();
    const { setGuestUser } = useGuest();
    const { cart } = useCart();
    const cartLineItems = computed(() => cartGetters.getItems(cart.value));

    const club_price = computed(() => {
      let club_price_savings = 0;
      for (let i = 0; i < cartLineItems.value.length; i++) {
        club_price_savings += (cartLineItems.value[i].price.current && cartLineItems.value[i].club_price) ? ((parseFloat(cartLineItems.value[i].price.current) - parseFloat(cartLineItems.value[i].club_price)) * parseFloat(cartLineItems.value[i].qty)) : 0
      }
      return club_price_savings
    });

    const form = ref({});
    const guestEmail = ref('');
    const error = reactive({
      login: null
    });
    function validEmail(email) {
      const regex = /(.+)@(.+){2,}\.(.+){2,}/;
      return regex.test(email.toLowerCase());
    }
    function validPassword(password) {
      return !!password && password.length > 5;
    }
    function submit() {
      if (this.valid) {
        this.submitted = true;
      }
    }
    const resetErrorValues = () => {
      error.login = null;
    };

    const handleForm = (fn) => async () => {
      resetErrorValues();
      let aa = await fn({ user: form.value });

      const hasUserErrors = userError.value.login;

      if (hasUserErrors) {
        error.login = userError.value.login?.message;
        return;
      }
      // const localPath = `${root.localePath()}/`;
      sessionStorage.removeItem('guest');
      return router.push('/');
    };

    const handleLogin = async () => handleForm(login)();

    const handleGuest = () => {
      if (!!guestEmail.value) {
        setGuestUser(guestEmail.value);
        window?.sessionStorage.setItem('guest', guestEmail.value);
        return router.push('/');
      }
    };

   const validateEmail = async (email) => {
      try {
        await NeverbounceValidateEmail(email);
      } catch (error) {
        console.error(error);
      }
    };

    // onMounted(()=>{
    //   validateEmail()
    // })

    return {
      form,
      error,
      userError,
      guestEmail,
      handleLogin,
      toggleSignupModal,
      toggleLoginModal,
      toggleForgotPasswordModal,
      handleForm,
      loading,
      validEmail,
      validPassword,
      submit,
      handleGuest,
      club_price,
      validateEmail
    };
  }
};
</script>

<style lang="scss" scoped></style>
