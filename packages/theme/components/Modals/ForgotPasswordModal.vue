<template>
    <SfModal
      v-e2e="'forgot-password-modal'"
      :visible="isForgotPasswordModalOpen"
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
        <div v-if="currentScreen === SCREEN_FORGOTTEN">
          <p>{{ $t('components.login_modal.forgot_password') }}</p>
          <ValidationObserver v-slot="{ handleSubmit }" key="log-in">
            <form class="form" @submit.prevent="handleSubmit(handleForgotten)">
              <ValidationProvider rules="required|email" v-slot="{ errors }">
                <SfInput
                  type="email"
                  id="email"
                  v-e2e="'forgot-modal-email'"
                  v-model="form.username"
                  :valid="!errors[0]"
                  :errorMessage="errors[0]"
                  name="email"
                  :label="
                    $t('components.login_modal.forgot_password_modal_email')
                  "
                  class="form__element"
                  @input="validateEmail(form.username)"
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
        </div>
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
  import NeverbounceValidateEmail from '../../components/utils/NeverbounceValidateEmail'
  
  export default {
    name: 'ForgotPasswordModal',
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
      const SCREEN_THANK_YOU = 'thankYouAfterForgotten';
      const SCREEN_FORGOTTEN = 'forgottenPassword';
  
      const { isForgotPasswordModalOpen, toggleForgotPasswordModal } =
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
      const currentScreen = ref(SCREEN_FORGOTTEN);
  
      const error = reactive({
        login: null,
      });
  
      const resetErrorValues = () => {
        error.login = null;
      };
  
      const barTitle = computed(() => {
        switch (currentScreen.value) {
          default:
            return context.root.$i18n.t(
              'components.login_modal.bar_title_screen_reset_password'
            );
        }
      });
  
      watch(isForgotPasswordModalOpen, () => {
        if (isForgotPasswordModalOpen) {
          form.value = {};
          resetErrorValues();
        }
      });
  
      const setCurrentScreen = (screenName) => {
        resetErrorValues();
        currentScreen.value = screenName;
      };
  
 
      const closeModal = () => {
        resetErrorValues();
        toggleForgotPasswordModal();
      };
  
      const handleSignup = () => {
        toggleForgotPasswordModal();
      };
  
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
        isForgotPasswordModalOpen,
        toggleForgotPasswordModal,
        handleSignup,
        forgotPasswordError,
        forgotPasswordLoading,
        handleForgotten,
        closeModal,
        userEmail,
        barTitle,
        currentScreen,
        setCurrentScreen,
        SCREEN_THANK_YOU,
        SCREEN_FORGOTTEN,
        fogotError,
        validateEmail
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
  