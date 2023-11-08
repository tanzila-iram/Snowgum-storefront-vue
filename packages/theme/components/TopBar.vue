<template>
  <SfTopBar class="topbar" v-if="!isAuthenticated">
    <!-- <template #left>
      <SfButton class="sf-button--text">{{ $t('components.top_bar.help_and_faqs') }}</SfButton>
    </template> -->
    <template #center>
      <!-- <p>{{ $t('components.top_bar.download') }}</p>
      <SfButton class="topbar__button sf-button--text">{{ $t('components.top_bar.find_out_more') }}</SfButton> -->
      <p>
        <SfButton
          class="sf-button--pure sf-header__action"
          :aria-label="
            $t('components.app_header.aria_label_open_account_button')
          "
          @click="handleAccountClick"
        >
          Login
        </SfButton>
        or
        <SfButton
          class="sf-button--pure sf-header__action"
          :aria-label="
            $t('components.app_header.aria_label_open_account_button')
          "
          @click="handleClick"
        >
          Join the Club
        </SfButton>
        for great deals
      </p>
    </template>
    <!-- <template #right>
      <LocaleSelector />
    </template> -->
  </SfTopBar>
</template>

<script>
import { SfButton, SfTopBar } from '@storefront-ui/vue';
import LocaleSelector from './LocaleSelector';
import { useUiState } from '~/composables';
import { useUser } from '@vue-storefront/spree';
import {
  useRouter,
} from '@nuxtjs/composition-api';

export default {
  components: {
    SfTopBar,
    SfButton,
    LocaleSelector,
  },
  setup(props, { root }) {
    const router = useRouter();
    const { toggleLoginModal, toggleSignupModal } = useUiState();
    const { isAuthenticated } = useUser();   

    const handleAccountClick = async () => {
      if (isAuthenticated.value) {
        const localeAccountPath = root.localePath({ name: 'my-account' });
        return router.push(localeAccountPath);
      }
      // toggleLoginModal
      const localPath = `${root.localePath()}/login`;
      return router.push(localPath);
      
    };
    const handleClick = async () => {

      toggleSignupModal();
      // const localPath = `${root.localePath()}/login`;
      // return router.push(localPath);
      
    };
    return {
      handleAccountClick,
      toggleSignupModal,
      isAuthenticated,
      handleClick,
    };
  },
};
</script>
<style lang="scss" scoped>
.topbar {
  // position: relative;
  // z-index: 2;
  // background-color: #3f3f3f;
  &__button {
    margin: 0;
  }
}
.sf-top-bar__center {
  p {
    font-size: 16px;
    margin: 0;
  }
}
</style>
