<template>
  <div class="cus-content-container">
    <div v-html="pagedata" class="content"></div>
  </div>
</template>

<script>
import { useVSFContext } from '@vue-storefront/core';
import { ref, useRoute } from '@nuxtjs/composition-api';
import { onSSR } from '@vue-storefront/core';

export default {
  name: 'AboutUs',
  setup() {
    const { $spree } = useVSFContext();
    const pagedata = ref(null);
    const metaContents = ref(null);
    const route = useRoute();

    onSSR(async () => {
      const response = await $spree.api.getCMSPage({
        contentPageSlug: 'slash-about-us',
      });
      metaContents.value = response;
      pagedata.value = response.content;
    });
    return {
      pagedata,
      metaContents,
      route,
    };
  },

  head() {
  const link = this.$route.path;
  const baseUrl = process.env.BASE_URL || 'https://snowgum.com.au';
    // const title =  `${this.metaContents?.meta_title} | Snowgum Shop`;
    // const description =  this.metaContents?.meta_description || '' ;
  let title = '';
  let description = '';

    if (this.metaContents) {
      title = this.metaContents.meta_title ? `${this.metaContents.meta_title} | Snowgum Shop` : 'AboutUs | Snowgum Shop';
      description = this.metaContents.meta_description || '';
    } else {
      title = 'AboutUs | Snowgum Shop';
    }

    return {
      title,
      meta: [
        {
          name: 'description',
          content: description,
        },
      ],
      link: [
        { rel: 'canonical', href: baseUrl+link }
      ],
    };
  },
};
</script>
<style lang=""></style>
