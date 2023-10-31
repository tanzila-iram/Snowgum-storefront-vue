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
  name: 'GuideJamboree2023',
  head() {
    return {
      title: 'Guide Jamboree - 15-21 January 2023 @ Ballarat, Victoria'
    };
  },
  setup () {
    const { $spree } = useVSFContext();
    const pagedata = ref(null);

    onMounted(async () => {
      const response = await $spree.api.getCMSPage({'contentPageSlug' : '/guidejamboree2023'});
      pagedata.value = response.content;
    });

    return {
      pagedata
    };
  }
};
</script>
<style lang=""></style>
