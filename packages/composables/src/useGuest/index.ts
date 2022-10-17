import { computed } from '@nuxtjs/composition-api';
import { sharedRef, useVSFContext, Logger } from '@vue-storefront/core';

 const useGuest = () => {
  // Loads context used to call API endpoint
  const context = useVSFContext();

  // Shared ref holding the response from the API
  const result = sharedRef(null, `useGuest`);

  // Shared ref indicating whether any method is waiting for the data from the API
  const loading = sharedRef(false, `useGuest-loading`);

  // Shared ref holding errors from the methods
  const error = sharedRef({
    setGuestUser: null
  }, `useGuest-error`);

  // Method to call an API endpoint and update `result`, `loading` and `error` properties
  const setGuestUser = async (params) => {
    Logger.debug(`useGuest/setGuestUser`, params);

    try {
      loading.value = true;
      // Change "yourIntegration" to the name of the integration
      result.value = {"guestEmail":params};
      error.value.setGuestUser = null;
    } catch (err) {
      error.value.setGuestUser = err;
      Logger.error(`useGuest/setGuestUser`, err);
    } finally {
      loading.value = false;
    }
  };

  return {
    setGuestUser,
    result: computed(() => result.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value)
  };
};

export default useGuest;