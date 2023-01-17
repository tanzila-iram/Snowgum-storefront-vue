<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <div v-if="responseMessage.success == true" class="alert alert-success"  v-html="responseMessage.successMessage"></div>
    <div v-if="responseMessage.error == true" class="alert alert-alert"  v-html="responseMessage.errorMessage"></div>
    <form
      id="password-reset-form"
      class="form"
      @submit.prevent="handleSubmit(submitForm)"
    >
      <div class="form__horizontal">
        <ValidationProvider
          rules="required|password"
          v-slot="{ errors }"
          class="form__element"
          vid="confirmation"
        >
          <SfInput
            type="password"
            data-cy="password-reset-input_newPassword"
            v-model="form.newPassword"
            name="newPassword"
            :label="$t('components.my_account.password_reset_form.new_password_label')"
            required
            :valid="!errors[0]"
            :errorMessage="errors[0]"
          />
        </ValidationProvider>
      </div>
      <div class="form__horizontal">
        <ValidationProvider
          rules="required|password|confirmed:confirmation"
          v-slot="{ errors }"
          class="form__element"
        >
          <SfInput
            type="password"
            data-cy="password-reset-input_newPasswordConfirmation"
            v-model="form.newPasswordConfirmation"
            name="newPasswordConfirmation"
            :label="$t('components.my_account.password_reset_form.confirm_password_label')"
            required
            :valid="!errors[0]"
            :errorMessage="errors[0]"
          />
        </ValidationProvider>
      </div>
      <SfButton class="form__button" :disabled="loading">
        <SfLoader  :class="{ loader: loading }" :loading="loading">
        <div>{{ "Change password" }}</div>
      </SfLoader>
      </SfButton>
    </form>
  </ValidationObserver>
</template>

<script>
import {
  SfInput,
  SfButton,
  SfSelect,
  SfLoader
} from '@storefront-ui/vue';
import { required, confirmed } from 'vee-validate/dist/rules';
import { ValidationProvider, ValidationObserver, extend } from 'vee-validate';
import { reactive,computed,ref} from '@nuxtjs/composition-api';
import { useUser } from '@vue-storefront/spree';
import { useVSFContext } from '@vue-storefront/core';

export default {
  name: 'PasswordResetForm',
  props:{
    displayResponseMessage:Function
  },
  components: {
    SfInput,
    SfButton,
    SfSelect,
    ValidationProvider,
    ValidationObserver,
    SfLoader
  },

  password: {
    type: Object,
    default: () => ({
      newPassword: '',
      newPasswordConfirmation: ''
    })
  },
  created() {
    extend('required', {
      ...required,
      message: this.$i18n.t('shared.validation.required')
    });
    extend('password', {
      validate: value => String(value).length >= 8 && String(value).match(/[A-Za-z]/gi) && String(value).match(/[0-9]/gi),
      message: this.$i18n.t('shared.validation.password.min_characters_letter_number', { minCharacters: 8 })
    });
    extend('confirmed', {
      ...confirmed,
      message: this.$i18n.t('shared.validation.confirmed.passwords')
    });
  },
  setup(props,password) {
    const { changePassword, loading,result,error } = useUser();
    const responseMessage = ref({error:false,success:false,errorMessage:"",successMessage:""});
    const { $toast } = useVSFContext();
    const response = computed(() => result.value);
     const errorResponse =computed(() => error.value)
    const form = reactive({
      newPassword: password.newPassword,
      newPasswordConfirmation: password.newPasswordConfirmation
    });

    const  submitForm = async () => {

     await changePassword({current: '', new: form.newPassword });
    //  form.newPassword=""
    //  form.newPasswordConfirmation=""
     props.displayResponseMessage(errorResponse);
    };

  
    return {
      form,
      submitForm,
      loading,
      responseMessage,
    };
  }
};
</script>

<style lang='scss' scoped>
.form {
  &__element {
    display: block;
    margin-bottom: var(--spacer-base);
  }
  &__select {
    display: flex;
    align-items: center;
    --select-option-font-size: var(--font-size--lg);
    ::v-deep .sf-select__dropdown {
      font-size: var(--font-size--lg);
      margin: 0;
      font-family: var(--font-family--secondary);
      font-weight: var(--font-weight--normal);
    }
  }
  &__button {
    display: block;
    margin-top: var(--spacer-lg);
  }
  &__horizontal {
    @include for-desktop {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
    }
    .form__element {
      @include for-desktop {
        flex: 1;
        margin-right: var(--spacer-lg);
      }
      &:last-child {
        margin-right: 0;
      }
    }
  }
}
</style>
