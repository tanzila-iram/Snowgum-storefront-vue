<template>
  <div class="cus-content-container">
    <div v-html="pagedata" class="content">
    </div>
  </div>
</template>
<script>
import { useVSFContext } from '@vue-storefront/core';
import { onMounted, ref } from '@nuxtjs/composition-api';

export default {
  name: 'GreatVicBikeRide2023',
  head() {
    return {
      title: 'Great Vic Bike Ride - Sat 25 Nov - Sun 3rd Dec 2023'
    };
  },
  setup () {
    const { $spree } = useVSFContext();
    const pagedata = ref(null);

    onMounted(async () => {
      const response = await $spree.api.getCMSPage({'contentPageSlug' : '/greatvicbikeride2023'});
      pagedata.value = response.content;
    });

    return {
      pagedata
    };
  }
};
</script>
<style lang=""></style>
