import { computed } from '@nuxtjs/composition-api';
import { sharedRef, useVSFContext, Logger } from '@vue-storefront/core';


 const useGiftCard = () => {
  
  // const useCart=useCart();
  // Loads context used to call API endpoint
  const context = useVSFContext();

  // Shared ref holding the response from the API
  const result = sharedRef(null, `useGiftCard`);

  // Shared ref indicating whether any method is waiting for the data from the API
  const loading = sharedRef(false, `useGiftCard-loading`);

  // Shared ref holding errors from the methods
  const error = sharedRef({
    search: null
  }, `useGiftCard-error`);

  // Method to call an API endpoint and update `result`, `loading` and `error` properties
  const search = async (data:{variant_id:String;email:String;name:String;note?:String;}) => {
    Logger.debug(`useGiftCard`, data);

    try {
      loading.value = true;
      // Change "yourIntegration" to the name of the integration
      result.value={};
      result.value = await context.$spree.api.buyGiftCard(data);
      if(result?.value?.error){
        throw new Error(result.value.error);
      }
      if(result?.value == false){
        throw new Error("Please login in to add gift card")
      }
    } catch (err) {
      error.value.search = err;
      Logger.error(`useGiftCard`, err);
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

export default useGiftCard;