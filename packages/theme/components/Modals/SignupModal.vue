<template>
  <SfModal
    v-e2e="'signup-modal'"
    :visible="isSignupModalOpen"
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
      <div class="form">
        <ValidationObserver v-slot="{ handleSubmit }" key="sign-up">
          <form
            class="form"
            @submit.prevent="handleSubmit(handleRegister)"
            autocomplete="off"
          >
            <ValidationProvider rules="required|email" v-slot="{ errors }">
              <SfInput
                type="email"
                id="email"
                v-e2e="'login-modal-email'"
                v-model="form.email"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                name="email"
                :label="$t('components.login_modal.email_modal_label')"
                class="form__element"
                @input="validateEmail(form.email)"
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
            <ValidationProvider rules="required|password" v-slot="{ errors }">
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
            <!-- <ValidationProvider
              :rules="{ required: { allowFalse: false } }"
              v-slot="{ errors }"
            >
              <SfCheckbox
                v-e2e="'login-modal-create-account'"
                v-model="createAccount"
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                name="create-account"
                :label="
                  $t('components.login_modal.create_an_account_modal_label')
                "
                class="form__element"
              />
            </ValidationProvider> -->
            <div class="sf-input__error-message" v-if="error.register">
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
          <SfButton class="sf-button--text" @click="handleLoginClick">
            {{ $t('components.login_modal.login_in_to_your_account') }}
          </SfButton>
        </div>
      </div>
    </transition>
  </SfModal>
</template>
<script>
import {
  ref,
  watch,
  reactive,
  computed,
  useRouter,
} from '@nuxtjs/composition-api';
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
    extend('password', {
      validate: (value) =>
        String(value).length >= 8 &&
        String(value).match(/[A-Za-z]/gi) &&
        String(value).match(/[0-9]/gi),
      message: this.$i18n.t(
        'shared.validation.password.min_characters_letter_number',
        { minCharacters: 8 }
      ),
    });
  },
  setup(_root, context) {
  const { isSignupModalOpen, toggleSignupModal, toggleLoginModal } =
  useUiState();
  const form = ref({});
  const userEmail = ref('');
  const router = useRouter();
  const createAccount = ref(false);
  const { register, loading, error: userError, load: loadUser } = useUser();

  const error = reactive({
    register: null,
  });

  const resetErrorValues = () => {
    error.register = null;
  };

  const loadNeverBounceScript = () => {
    const existingScript = document.getElementById('neverbounce-script');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.id = 'neverbounce-script';
    script.src = 'https://cdn.neverbounce.com/widget/dist/NeverBounce.js';
    script.async = true;
    document.body.appendChild(script);
    script.onload = () => {
      console.log('NeverBounce script reloaded');
    };
  };

  const barTitle = computed(() => {
    return context.root.$i18n.t(
      'components.login_modal.bar_title_screen_register'
    );
  });

  watch(isSignupModalOpen, (newValue) => {
  if (newValue) {
    form.value = {};
    resetErrorValues();
    loadNeverBounceScript();
  } else {
    const existingScript = document.getElementById('neverbounce-script');
    if (existingScript) {
      existingScript.remove();
    }
  }
});

  const handleForm = (fn) => async () => {
    resetErrorValues();
    await fn({ user: form.value });

    const hasUserErrors = userError.value.register;

    if (hasUserErrors) {
      error.register = userError.value.register?.message;
      return;
    }
    await loadUser();
    toggleSignupModal();
    sessionStorage.removeItem('guest');
    return router.push('/');
  };

  const handleLoginClick = () => {
    toggleLoginModal();
    toggleSignupModal();
  };

  const closeModal = () => {
    resetErrorValues();
    toggleSignupModal();
  };

  const handleRegister = async () => handleForm(register)();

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
    isSignupModalOpen,
    toggleSignupModal,
    handleRegister,
    closeModal,
    userEmail,
    barTitle,
    handleLoginClick,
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
