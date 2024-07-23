<template>
    <ValidationObserver v-slot="{ handleSubmit }">
      <form
        id="password-reset-form"
        class="form"
        @submit.prevent="handleSubmit(submitForm)"
      >
        <div class="form__horizontal">
            <ValidationProvider
            rules="required|firstName"
            v-slot="{ errors }"
            class="form__element"
            >
            <SfInput
                type="text"
                data-cy="password-reset-input_newPasswordConfirmation"
                v-model="form.firstName"
                name="firstName"
                label="First Name"              
                required    
                :valid="!errors[0]"
                :errorMessage="errors[0]"
            />            
            </ValidationProvider>
        </div>
        <div class="form__horizontal">
            <ValidationProvider
            rules="required|lastName"
            v-slot="{ errors }"
            class="form__element"
            >
            <SfInput
                type="text"
                data-cy="password-reset-input_newPasswordConfirmation"
                v-model="form.lastName"
                name="lastName"
                label="Last Name"              
                required    
                :valid="!errors[0]"
                :errorMessage="errors[0]"
            />            
            </ValidationProvider>
        </div>
        <div class="form__horizontal">
            <ValidationProvider
            rules="required|email"
            v-slot="{ errors }"
            class="form__element"
            >
            <SfInput
                type="email"
                id="email"
                data-cy="password-reset-input_newPasswordConfirmation"
                v-model="form.email"
                name="email"
                label="Email"              
                required    
                :valid="!errors[0]"
                :errorMessage="errors[0]"
                @input="validateEmail(form.email)"
            />            
            </ValidationProvider>
        </div>
        <SfButton class="" :disabled="loading">
        <SfLoader  :class="{ loader: loading }" :loading="loading">
        <div>{{ "Update"}}</div>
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
  import { required, email } from 'vee-validate/dist/rules';
  import { ValidationProvider, ValidationObserver, extend } from 'vee-validate';
  import { reactive,computed,ref} from '@nuxtjs/composition-api';
  import { useUser } from '@vue-storefront/spree';
  import { useVSFContext } from '@vue-storefront/core';
  import NeverbounceValidateEmail from '../../components/utils/NeverbounceValidateEmail'
  
  export default {
    name: 'ProfileForm',
    props:{
      // displayResponseMessageProfile:Function
    },
    components: {
      SfInput,
      SfButton,
      SfSelect,
      ValidationProvider,
      ValidationObserver,
      SfLoader
    },
  
    userData: {
      type: Object,
      default: () => ({
        firstName: '',
        lastName: '',
        email: '',
      })
    },
    created() {
        extend('required', {
            ...required,
            message: this.$i18n.t('shared.validation.required')
        });
        extend('firstName', {
            validate: value => String(value).length >= 4,
            message: this.$i18n.t('shared.validation.min', { length: 4 })
            });
        extend('lastName', {
            validate: value => String(value).length >= 4,
            message: this.$i18n.t('shared.validation.min', { length: 4 })
            });
        extend('email', {
            ...email,
            });
    },
    setup(props,userData) {
        const { updateUser, loading,result, error} = useUser();
        const { isAuthenticated, user } = useUser();
        const { $toast } = useVSFContext();
        const response = computed(() => result.value);
        const errorResponse = computed(() => error.value)
        const form = reactive({
            firstName: user.value.firstName,
            lastName: user.value.lastName,
            email: user.value.email,        
        });

        const  submitForm = async () => {
            let user = {...form};
            await updateUser({current: '', user: user });
            if (errorResponse?.value?.updateUser) {
              let errorMes = errorResponse?.value?.updateUser?.response?.data?.summary || "Something wrong";
              $toast.error(errorMes, { duration: 5000 });
            } else {
              $toast.success('Profile Updated Successfully', { duration: 5000 });
            }
        }

        const validateEmail = async (email) => {
          try {
            await NeverbounceValidateEmail(email);
          } catch (error) {
            console.error(error);
          }
        };
    
      return {
        form,
        submitForm,
        loading,
        validateEmail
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
  