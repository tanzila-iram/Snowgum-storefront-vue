import { computed } from '@nuxtjs/composition-api';
import { sharedRef, useVSFContext, Logger } from '@vue-storefront/core';

 const useBanners = () => {
  // Loads context used to call API endpoint
  const context = useVSFContext();

  // Shared ref holding the response from the API
  const banners = sharedRef(null, `useBanners`);

  // Shared ref indicating whether any method is waiting for the data from the API
  const loading = sharedRef(false, `useBanners-loading`);

  // Shared ref holding errors from the methods
  const error = sharedRef({
    getImages: null
  }, `useBanners-error`);

  // Method to call an API endpoint and update `banners`, `loading` and `error` properties
  const getImages = async () => {
    Logger.debug(`useBanners`);

    try {
      loading.value = true;
      // Change "yourIntegration" to the name of the integration
      banners.value = await context.$spree.api.getBanners()
      error.value.getImages = null;
    } catch (err) {
      error.value.getImages = err;
      Logger.error(`useBanners`, err);
    } finally {
      loading.value = false;
    }
  };

  return {
    getImages,
    banners: computed(() => banners.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value)
  };
};

export default useBanners;