<template>
    <div class="cus-content-container">
      <div v-if="pagedata" v-html="pagedata" class="content"></div>
      <div v-else>Loading...</div>
    </div>
  </template>

  <script>
  import { useVSFContext } from '@vue-storefront/core';
  import { ref, onMounted } from '@nuxtjs/composition-api';
  import { onSSR } from '@vue-storefront/core';
  import { useRoute } from '@nuxtjs/composition-api';

  export default {
    name: 'CMSPage',
    setup() {
      const { $spree } = useVSFContext();
      const pagedata = ref(null);
      const metaContents = ref(null);
      const route = useRoute();

      const fetchCMSPageData = async () => {
        const slug = route.value.params.slug;
        const response = await $spree.api.getCMSPage({
          contentPageSlug: slug,
        });
        metaContents.value = response;
        pagedata.value = response.content;
      };

      onSSR(fetchCMSPageData);
      onMounted(fetchCMSPageData);

      return {
        pagedata,
        metaContents,
      };
    },

    head() {
      const link = this.$route.path;
      const baseUrl = process.env.BASE_URL || 'https://your-site-url.com';
      let title = 'CMS Page';
      let description = '';

      if (this.metaContents) {
        title = this.metaContents.meta_title || 'CMS Page';
        description = this.metaContents.meta_description || '';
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
          { rel: 'canonical', href: baseUrl + link },
        ],
      };
    },
  };
  </script>

  <style scoped>
  /* Add styles if necessary */
  </style>
