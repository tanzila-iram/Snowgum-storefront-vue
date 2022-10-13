<template>
  <SfTopBar class="topbar">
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
          @click="handleAccountClick"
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

export default {
  components: {
    SfTopBar,
    SfButton,
    LocaleSelector
  },
  setup(props, { root }) {
    const {
      toggleLoginModal
    } = useUiState();  
    const { isAuthenticated } = useUser();

    const handleAccountClick = async () => {
      if (isAuthenticated.value) {
        const localeAccountPath = root.localePath({ name: 'my-account' });
        return router.push(localeAccountPath);
      }

      toggleLoginModal();
    };
    return {
      handleAccountClick
    };
  }
};

</script>
<style lang="scss" scoped>
.topbar {
  position: relative;
  z-index: 2;
  background-color: #3F3F3F;
  &__button {
    margin: 0 0 0 var(--spacer-xs);
  }
}
.sf-top-bar__center{
  p {
    font-size: 16px;
  }
}
</style>
