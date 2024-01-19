<template>
  <div>
    <div
      v-if="responseMessage.success == true"
      class="alert alert-success"
      v-html="responseMessage.successMessage"
    ></div>
    <div
      v-if="responseMessage.error == true"
      class="alert alert-alert"
      v-html="responseMessage.errorMessage"
    ></div>
    <SfTabs :open-tab="1">
      <!-- Personal data update -->
      <SfTab :title="$t('pages.my_account.my_profile.tab_title_personal_data')">
        <p class="message">
          {{ $t('pages.my_account.my_profile.feel_free_to_edit') }}
        </p>

        <ProfileUpdateForm @submit="updatePersonalData" />

        <!-- <p class="notice">
          {{ $t('pages.my_account.my_profile.use_your_personal_data') }}
          <a href="/privacypolicy">{{
            $t('pages.my_account.my_profile.privacy_policy')
          }}</a>
        </p> -->
      </SfTab>
      <!-- Password reset -->
      <SfTab
        :title="$t('pages.my_account.my_profile.tab_title_password_change')"
      >
        <p class="message">
          {{
            $t('pages.my_account.my_profile.change_password_your_account')
          }}:<br />
        </p>
        <PasswordResetForm :displayResponseMessage="displayResponseMessage" />
      </SfTab>
      <!-- Profile update -->
      <SfTab
        :title="$t('pages.my_account.my_profile.tab_title_profile_update')"
        id="update-profile-tab"
      >
        <p class="message">
          {{
            $t('pages.my_account.my_profile.update_profile_details')
          }}:<br />
        </p>
        <ProfileForm />
      </SfTab>
    </SfTabs>
  </div>
</template>

<script>
import ProfileUpdateForm from '~/components/MyAccount/ProfileUpdateForm';
import PasswordResetForm from '~/components/MyAccount/PasswordResetForm';
import ProfileForm from '~/components/MyAccount/ProfileForm.vue';
import { SfTabs, SfInput, SfButton } from '@storefront-ui/vue';
import { useUser } from '@vue-storefront/spree';
import { ref } from '@nuxtjs/composition-api';

export default {
  name: 'PersonalDetails',

  components: {
    SfTabs,
    SfInput,
    SfButton,
    ProfileUpdateForm,
    PasswordResetForm,
    ProfileForm,
  },

  setup() {
    const { updateUser } = useUser();
    const responseMessage = ref({
      error: false,
      success: false,
      errorMessage: '',
      successMessage: '',
    });

    const formHandler = async (fn, onComplete, onError) => {
      try {
        const data = await fn();
        await onComplete(data);
      } catch (error) {
        onError(error);
      }
    };

    const displayResponseMessage = (errorResponse) => {
      if (errorResponse?.value?.changePassword) {
        responseMessage.value.error = true;
        responseMessage.value.errorMessage =
          errorResponse.value.changePassword = {};
      } else {
        responseMessage.value.success = true;
        responseMessage.value.successMessage = 'Password changed successfully';
      }
      setTimeout(function () {
        responseMessage.value.success = false;
        responseMessage.value.successMessage = '';
        responseMessage.value.error = false;
        responseMessage.value.errorMessage = '';
      }, 10000);
    };

    const updatePersonalData = ({ form, onComplete, onError }) =>
      formHandler(() => updateUser({ user: form.value }), onComplete, onError);

    return {
      updatePersonalData,
      responseMessage,
      displayResponseMessage,
    };
  },
};
</script>

<style lang="scss" scoped>
.message,
.notice {
  font-family: var(--font-family--primary);
  line-height: 1.6;

  a {
    color: #f0652b;
    text-decoration: underline;
  }
}

.message {
  margin: var(--spacer-sm) 0 var(--spacer-xl) 0;
  font-size: var(--font-size--base);

  &__label {
    font-weight: 400;
  }
}

.notice {
  margin: var(--spacer-lg) 0 0 0;
  font-size: var(--font-size--sm);
}
</style>
