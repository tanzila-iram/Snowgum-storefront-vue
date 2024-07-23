<template>
  <SfModal
    v-e2e="'login-modal'"
    :visible="isLoginModalOpen"
    class="modal"
    @close="closeModal"
  >
    <template #modal-bar>
      <SfBar
        class="sf-modal__bar smartphone-only"
        :close="true"
        :title="barTitle"
        @click:close="closeModal"
      />
    </template>
    <transition name="sf-fade" mode="out-in">
      <div v-if="currentScreen === SCREEN_LOGIN">
        <ValidationObserver v-slot="{ handleSubmit }" key="log-in">
          <form class="form" @submit.prevent="handleSubmit(handleLogin)">
            <ValidationProvider rules="required|email" v-slot="{ errors }">
              <SfInput
                type="email"
                id="email"
                v-e2e="'login-modal-email'"
                v-model="form.username"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                name="email"
                :label="$t('components.login_modal.email_modal_label')"
                class="form__element"
                @input="validateEmail(form.username)"
              />
            </ValidationProvider>
            <ValidationProvider rules="required" v-slot="{ errors }">
              <SfInput
                v-e2e="'login-modal-password'"
                v-model="form.password"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                name="password"
                :label="$t('components.login_modal.password_modal_label')"
                type="password"
                class="form__element"
              />
            </ValidationProvider>
            <SfCheckbox
              v-e2e="'login-modal-remember-me'"
              v-model="rememberMe"
              name="remember-me"
              :label="$t('components.login_modal.remember_me_modal_label')"
              class="form__element checkbox"
            />
            <div class="sf-input__error-message" v-if="error.login">
              {{ error.login }}
            </div>
            <SfButton
              v-e2e="'login-modal-submit'"
              type="submit"
              class="sf-button--full-width form__button"
              :disabled="loading"
            >
              <SfLoader :class="{ loader: loading }" :loading="loading">
                <div>{{ $t('components.login_modal.login') }}</div>
              </SfLoader>
            </SfButton>
          </form>
        </ValidationObserver>
        <div class="action">
          <SfButton
            class="sf-button--text"
            @click="setCurrentScreen(SCREEN_FORGOTTEN)"
          >
            {{ $t('components.login_modal.forgotten_password') }}
          </SfButton>
        </div>
        <div class="bottom">
          <SfButton
            class="sf-button--full-width form__button form__join-club-btn"
            @click="handleSignup()"
          >
            {{ $t('components.login_modal.register_today') }}
          </SfButton>
          <p class="bottom__paragraph__head">
            {{ $t('components.login_modal.no_account') }}
          </p>
        </div>
      </div>
      <div v-else-if="currentScreen === SCREEN_FORGOTTEN">
        <p>{{ $t('components.login_modal.forgot_password') }}</p>
        <ValidationObserver v-slot="{ handleSubmit }" key="log-in">
          <form class="form" @submit.prevent="handleSubmit(handleForgotten)">
            <ValidationProvider rules="required|email" v-slot="{ errors }">
              <SfInput
                v-e2e="'forgot-modal-email'"
                v-model="form.username"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                name="email"
                :label="
                  $t('components.login_modal.forgot_password_modal_email')
                "
                class="form__element"
              />
            </ValidationProvider>
            <div v-if="forgotPasswordError.request">
              {{ fogotError }}
            </div>
            <SfButton
              v-e2e="'forgot-modal-submit'"
              type="submit"
              class="sf-button--full-width form__button"
              :disabled="forgotPasswordLoading"
            >
              <SfLoader
                :class="{ loader: forgotPasswordLoading }"
                :loading="forgotPasswordLoading"
              >
                <div>{{ $t('components.login_modal.reset_password') }}</div>
              </SfLoader>
            </SfButton>
          </form>
        </ValidationObserver>
      </div>
      <div v-else-if="currentScreen === SCREEN_THANK_YOU" class="thank-you">
        <i18n
          tag="p"
          class="thank-you__paragraph"
          path="components.login_modal.forgot_password_confirmation"
        >
          <span class="thank-you__paragraph--bold">{{ userEmail }}</span>
        </i18n>
        <!-- <p class="thank-you__paragraph">
          {{ $t('components.login_modal.thank_you_inbox') }}
        </p> -->
      </div>
      <!-- <div v-else class="form">
        <ValidationObserver v-slot="{ handleSubmit }" key="sign-up">
          <form class="form" @submit.prevent="handleSubmit(handleRegister)" autocomplete="off">
            <ValidationProvider rules="required|email" v-slot="{ errors }">
              <SfInput
                v-e2e="'login-modal-email'"
                v-model="form.email"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                name="email"
                :label="$t('components.login_modal.email_modal_label')"
                class="form__element"
              />
            </ValidationProvider>
            <ValidationProvider rules="required" v-slot="{ errors }">
              <SfInput
                v-e2e="'login-modal-firstName'"
                v-model="form.firstName"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                name="first-name"
                :label="$t('components.login_modal.first_name_modal_label')"
                class="form__element"
              />
            </ValidationProvider>
            <ValidationProvider rules="required" v-slot="{ errors }">
              <SfInput
                v-e2e="'login-modal-lastName'"
                v-model="form.lastName"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                name="last-name"
                :label="$t('components.login_modal.last_name_modal_label')"
                class="form__element"
              />
            </ValidationProvider>
            <ValidationProvider rules="required" v-slot="{ errors }">
              <SfInput
                v-e2e="'login-modal-password'"
                v-model="form.password"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                name="password"
                :label="$t('components.login_modal.password_modal_label')"
                type="password"
                class="form__element"
              />
            </ValidationProvider>
            <ValidationProvider :rules="{ required: { allowFalse: false } }" v-slot="{ errors }">
              <SfCheckbox
                v-e2e="'login-modal-create-account'"
                v-model="createAccount"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                name="create-account"
                :label="$t('components.login_modal.create_an_account_modal_label')"
                class="form__element"
              />
            </ValidationProvider>
            <div v-if="error.register">
              {{ error.register }}
            </div>
            <SfButton
              type="submit"
              class="sf-button--full-width form__button"
              :disabled="loading"
            >
              <SfLoader :class="{ loader: loading }" :loading="loading">
                <div>{{ $t('components.login_modal.create_an_account') }}</div>
              </SfLoader>
            </SfButton>
          </form>
        </ValidationObserver>
        <div class="action">
          {{ $t('components.login_modal.or') }}
          <SfButton class="sf-button--text" @click="setCurrentScreen(SCREEN_LOGIN)">
            {{ $t('components.login_modal.login_in_to_your_account') }}
          </SfButton>
        </div>
      </div> -->
    </transition>
  </SfModal>
</template>
<script>
import { ref, watch, reactive, computed } from '@nuxtjs/composition-api';
import {
  SfModal,
  SfInput,
  SfButton,
  SfCheckbox,
  SfLoader,
  SfAlert,
  SfBar,
} from '@storefront-ui/vue';
import { ValidationProvider, ValidationObserver, extend } from 'vee-validate';
import { required, email } from 'vee-validate/dist/rules';
import { useUiState } from '~/composables';
import { useUser, useForgotPassword } from '@vue-storefront/spree';
import NeverbounceValidateEmail from '../components/utils/NeverbounceValidateEmail';

export default {
  name: 'LoginModal',
  components: {
    SfModal,
    SfInput,
    SfButton,
    SfCheckbox,
    SfLoader,
    SfAlert,
    ValidationProvider,
    ValidationObserver,
    SfBar,
  },
  created() {
    extend('required', {
      ...required,
      message: this.$i18n.t('shared.validation.required'),
    });
    extend('email', {
      ...email,
      message: this.$i18n.t('shared.validation.email'),
    });
  },
  setup(_root, context) {
    const SCREEN_LOGIN = 'login';
    // const SCREEN_REGISTER = 'register';
    const SCREEN_THANK_YOU = 'thankYouAfterForgotten';
    const SCREEN_FORGOTTEN = 'forgottenPassword';

    const { isLoginModalOpen, toggleLoginModal, toggleSignupModal } =
      useUiState();
    const form = ref({});
    const userEmail = ref('');
    const createAccount = ref(false);
    const rememberMe = ref(false);
    const fogotError = ref({});
    const {
      register,
      login,
      loading,
      error: userError,
      load: loadUser,
    } = useUser();
    const {
      request,
      error: forgotPasswordError,
      loading: forgotPasswordLoading,
    } = useForgotPassword();
    const currentScreen = ref(SCREEN_LOGIN);

    const error = reactive({
      login: null,
      // register: null
    });

    const resetErrorValues = () => {
      error.login = null;
      // error.register = null;
    };

    const barTitle = computed(() => {
      switch (currentScreen.value) {
        case SCREEN_LOGIN:
          return context.root.$i18n.t(
            'components.login_modal.bar_title_screen_login'
          );
        // case SCREEN_REGISTER:
        //   return context.root.$i18n.t('components.login_modal.bar_title_screen_register');
        default:
          return context.root.$i18n.t(
            'components.login_modal.bar_title_screen_reset_password'
          );
      }
    });

    watch(isLoginModalOpen, () => {
      if (isLoginModalOpen) {
        form.value = {};
        resetErrorValues();
      }
    });

    const setCurrentScreen = (screenName) => {
      resetErrorValues();
      currentScreen.value = screenName;
    };

    const handleForm = (fn) => async () => {
      resetErrorValues();
      await fn({ user: form.value });

      const hasUserErrors =
        /*userError.value.register ||*/ userError.value.login;

      if (hasUserErrors) {
        error.login = userError.value.login?.message;
        // error.register = userError.value.register?.message;
        return;
      }
      await loadUser();
      sessionStorage.removeItem('guest');
      toggleLoginModal();
    };

    const closeModal = () => {
      resetErrorValues();
      setCurrentScreen(SCREEN_LOGIN);
      toggleLoginModal();
    };

    // const handleRegister = async () => handleForm(register)();

    const handleSignup = () => {
      toggleSignupModal();
      toggleLoginModal();
    };

    const handleLogin = async () => handleForm(login)();

    const handleForgotten = async () => {
      userEmail.value = form.value.username;
      await request({ email: userEmail.value });
      if (!forgotPasswordError.value.request) {
        setCurrentScreen(SCREEN_THANK_YOU);
        fogotError.value = '';
      } else if (forgotPasswordError?.value?.request) {
        if (
          forgotPasswordError.value.request.message ==
          'Request failed with status code 404'
        ) {
          fogotError.value = 'No user registerd from this email address.';
        } else {
          fogotError.value = forgotPasswordError.value.request.message;
        }
      }
    };

    const validateEmail = async (email) => {
      try {
        await NeverbounceValidateEmail(email);
      } catch (error) {
        console.error(error);
      }
    };

    return {
      form,
      error,
      userError,
      loading,
      createAccount,
      rememberMe,
      isLoginModalOpen,
      toggleLoginModal,
      handleLogin,
      // handleRegister,
      handleSignup,
      forgotPasswordError,
      forgotPasswordLoading,
      handleForgotten,
      closeModal,
      userEmail,
      barTitle,
      currentScreen,
      setCurrentScreen,
      SCREEN_LOGIN,
      // SCREEN_REGISTER,
      SCREEN_THANK_YOU,
      SCREEN_FORGOTTEN,
      fogotError,
      validateEmail,
    };
  },
};
</script>

<style lang="scss" scoped>
.modal {
  --modal-index: 3;
  --overlay-z-index: 3;
}
.form {
  margin-top: var(--spacer-sm);
  &__element {
    margin: 0 0 var(--spacer-xl) 0;
  }
}
.action {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: var(--spacer-xl) 0 var(--spacer-xl) 0;
  font: var(--font-weight--light) var(--font-size--base) / 1.6
    var(--font-family--secondary);
  & > * {
    margin: 0 0 0 var(--spacer-xs);
  }
}
.action {
  margin: var(--spacer-xl) 0 var(--spacer-xl) 0;
}
.checkbox {
  margin-bottom: var(--spacer-2xl);
}
.bottom {
  text-align: center;
  margin-bottom: var(--spacer-lg);
  font-size: var(--h3-font-size);
  font-weight: var(--font-weight--semibold);
  font-family: var(--font-family--secondary);
  &__paragraph {
    color: var(--c-primary);
    margin: 0 0 var(--spacer-base) 0;
    @include for-desktop {
      margin: 0;
    }
    &__head {
      font-size: var(--font-size--sm);
      font-weight: var(--font-weight--light);
      color: var(--c-secondary);
    }
  }
  .form {
    &__join-club-btn {
      background: var(--_c-dark-secondary);
    }
  }
}
.thank-you {
  &__paragraph {
    &--bold {
      font-weight: var(--font-weight--semibold);
    }
  }
}
.form {
  .form__element {
    margin-bottom: 10px;
  }
  button {
    margin-top: 20px;
    &:active {
      text-decoration: none;
    }
  }
  .action {
    button {
      margin-top: 0;
    }
  }
}
.modal {
  .action {
    margin: 15px 0 5px;
  }
  .bottom {
    margin: 20px 0 5px;
    border-top: 1px solid #eee;
    padding-top: 15px;
    .bottom__paragraph {
      font-size: 20px;
    }
  }
  .sf-modal__content {
    p {
      font-family: var(--font-family--secondary);
    }
  }
}
</style>
