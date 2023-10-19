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
  name: 'TermsAndConditions',
  head() {
    return {
      title: 'Terms And Conditions - Snowgum Shop',
      meta: [
        {content: ''},
    ]
    };
  },
  setup () {
    const { $spree } = useVSFContext();
    const pagedata = ref(null);
    
    onMounted(async () => {
      const response = await $spree.api.getCMSPage({'contentPageSlug' : 'slash-terms-and-conditions'});
      pagedata.value = response.content
    });

    return {
      pagedata
    }
  }
};
</script>
<style lang=""></style>
