import { computed } from '@nuxtjs/composition-api';
import { sharedRef, useVSFContext, Logger } from '@vue-storefront/core';

 const useCategoryBanners = () => {
  // Loads context used to call API endpoint
  const context = useVSFContext();

  // Shared ref holding the response from the API
  const categoryBanners = sharedRef(null, `useCategoryBanners`);

  // Shared ref indicating whether any method is waiting for the data from the API
  const loading = sharedRef(false, `useCategoryBanners-loading`);

  // Shared ref holding errors from the methods
  const error = sharedRef({
    getCategoryImages: null
  }, `useCategoryBanners-error`);

  // Method to call an API endpoint and update `banners`, `loading` and `error` properties
  const getCategoryImages = async () => {
    // Logger.debug(`useCategoryBanners`);
    try {
      loading.value = true;
      // Change "yourIntegration" to the name of the integration
      let response = await context.$spree.api.getCategoryBanners();
      categoryBanners.value = response
      error.value.getCategoryImages = null;
    } catch (err) {
      error.value.getCategoryImages = err;
      // Logger.error(`useCategoryBanners`, err);
    } finally {
      loading.value = false;
    }
  };

  return {
    getCategoryImages,
    categoryBanners: computed(() => categoryBanners.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value)
  };
};

export default useCategoryBanners;