import { computed } from '@nuxtjs/composition-api';
import { sharedRef, useVSFContext, Logger } from '@vue-storefront/core';

 const useTaxonomies = () => {
  // Loads context used to call API endpoint
  const context = useVSFContext();

  // Shared ref holding the response from the API
  const result = sharedRef(null, `useTaxonomies`);

  // Shared ref indicating whether any method is waiting for the data from the API
  const loading = sharedRef(false, `useTaxonomies-loading`);

  // Shared ref holding errors from the methods
  const error = sharedRef({
    search: null
  }, `useTaxonomies-error`);

  // Method to call an API endpoint and update `result`, `loading` and `error` properties
  const search = async (params) => {
    Logger.debug(`useTaxonomies/search`, params);

    try {
      loading.value = true;
      // Change "yourIntegration" to the name of the integration
      result.value = await context.$spree.api.getTaxonomies(params);
      error.value.search = null;
    } catch (err) {
      error.value.search = err;
      Logger.error(`useTaxonomies/search`, err);
    } finally {
      loading.value = false;
    }
  };

  return {
    search,
    result: computed(() => result.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value)
  };
};

export default useTaxonomies;