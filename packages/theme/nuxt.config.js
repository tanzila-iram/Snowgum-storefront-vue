import theme from './themeConfig';
import webpack from 'webpack';

export default {
  ssr: true,
  server: {
    port: process.env.PORT || 3000,
    host: process.env.HOST || '0.0.0.0'
  },
  head: {
    title: 'Snowgum Shop',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content: '',
        skip: true
      },
      {
        name: 'google-site-verification',
        content: 'p0waIAXVB_-pM9vhuuQb8UlC7E1lbrRyLeADhZ0O27w'
      },
      {
        hid: "apple-mobile-web-app-title",
        name: "apple-mobile-web-app-title",
        content: ''
      },
      {
        hid: "og:site_name",
        name: "og:site_name",
        content: ''
      },
      {
        hid: "og:site_name",
        name: "og:site_name",
        content: ''
      },
      {
        hid: "og:title",
        name: "og:title",
        content: ''
      },
      {
        name: "generator",
        content: ''
      },
      {
        name: "generator",
        content: ''
      },
      {
        hid: "og:description",
        name: "og:description",
        content: '',
        skip: true
      }
    ],
    script: [
      {
        src: "https://js.braintreegateway.com/web/dropin/1.33.7/js/dropin.min.js",
      },
      {
        src: "https://secure.ewaypayments.com/scripts/eCrypt.min.js",
      },
      {
        src: 'https://www.google.com/recaptcha/api.js?render',
        async: true,
        defer: true
      }
    ],
    link: [
      {
        rel: 'icon',
        type: 'image/x-icon',
        href: '/favicon.ico'
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'crossorigin'
      },
      {
        rel: 'preload',
        href: 'https://fonts.googleapis.com/css?family=Raleway:300,400,400i,500,600,700|Roboto:300,300i,400,400i,500,700&display=swap',
        as: 'style'
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css?family=Raleway:300,400,400i,500,600,700|Roboto:300,300i,400,400i,500,700&display=swap',
        media: 'print',
        onload: 'this.media=\'all\'',
        once: true
      }
    ]
  },
  loading: { color: '#fff' },
  plugins: ['~/plugins/i18n.js', '~/plugins/v-tooltip', { src: '~plugins/gtm.js', mode: 'client' }],
  buildModules: [
    // to core
    '@nuxtjs/composition-api/module',
    '@nuxt/typescript-build',
    '@nuxtjs/google-fonts',
    '@nuxtjs/pwa',
    '@nuxtjs/style-resources',
    ['@vue-storefront/spree/nuxt', {}],
    ['@vue-storefront/nuxt', {
      // @core-development-only-start
      coreDevelopment: true,
      // @core-development-only-end
      useRawSource: {
        dev: [
          '@vue-storefront/spree',
          '@vue-storefront/core'
        ],
        prod: [
          '@vue-storefront/spree',
          '@vue-storefront/core'
        ]
      },
      logger: {
        verbosity: process.env.NODE_ENV === 'development' ? 'debug' : 'error'
      }
    }],
    // @core-development-only-start
    ['@vue-storefront/nuxt-theme', {
      generate: {
        replace: {
          apiClient: '@vue-storefront/spree-api',
          composables: '@vue-storefront/spree'
        }
      }
    }]
    // @core-development-only-end
    /* project-only-start
    ['@vue-storefront/nuxt-theme'],
    project-only-end */
  ],
  modules: [
    ['@vue-storefront/nuxt', {
      i18n: {
        useNuxtI18nModule: true
      }
    }],
    ['nuxt-i18n', {
      baseUrl: process.env.BASE_URL || 'https://snowgum.com.au'
    }],
    'cookie-universal-nuxt',
    'vue-scrollto/nuxt',
    '@vue-storefront/middleware/nuxt',
    '@nuxtjs/toast',
    // '@nuxtjs/sitemap',
  ],
  toast: {
    position: 'top-right',
    // register: [ // Register custom toasts
    //   {
    //     name: 'toast-error',
    //     message: 'Oops...Something went wrong',
    //     options: {
    //       type: 'error'
    //     }
    //   }
    // ]
  },
  i18n: {
    detectBrowserLanguage: false,
    currency: 'USD',
    country: 'US',
    strategy: 'prefix_except_default',
    langDir: 'lang/',
    defaultLocale: 'en',
    locales: [
      {
        code: 'de',
        iso: 'de-DE',
        label: 'German',
        file: 'de.js'
      },
      {
        code: 'en',
        iso: 'en-US',
        label: 'English',
        file: 'en.js'
      }
    ],
    currencies: [
      { name: 'USD', label: 'Dollar' }, { name: 'AUD', label: 'Australian Dollar' }
    ],
    vueI18n: {
      silentTranslationWarn: false,
      fallbackLocale: 'en',
      numberFormats: {
        de: {
          currency: {
            style: 'currency',
            currency: 'EUR',
            currencyDisplay: 'narrowSymbol',
            currencyDefault: 'EUR'
          }
        },
        en: {
          currency: {
            style: 'currency',
            currency: 'AUD',
            currencyDisplay: 'narrowSymbol',
            currencyDefault: 'AUD'
          }
        }
      }
    }
  },
  pwa: {
    meta: {
      theme_color: '#f0652b'
    }
  },
  googleFonts: {
    families: {
      Raleway: {
        wght: [300, 400, 500, 600, 700],
        ital: [400]
      },
      Roboto: {
        wght: [300, 400, 500, 700],
        ital: [300, 400]
      }
    },
    display: 'swap'
  },
  css: [
    '~/assets/styles.scss'
  ],
  styleResources: {
    scss: [
      require.resolve('@storefront-ui/shared/styles/_helpers.scss', { paths: [process.cwd()] }),
      '~/assets/components/*.scss'
    ]
  },
  build: {
    transpile: [
      'vee-validate/dist/rules'
    ],
    plugins: [
      new webpack.DefinePlugin({
        'process.VERSION': JSON.stringify({
          // eslint-disable-next-line global-require
          version: require('./package.json').version,
          lastCommit: process.env.LAST_COMMIT || ''
        })
      })
    ]
  },
  router: {
    middleware: ['checkout', 'order-details'],
    scrollBehavior(_to, _from, savedPosition) {
      if (savedPosition) {
        return savedPosition;
      } else {
        return { x: 0, y: 0 };
      }
    },
    extendRoutes(routes, resolve) {
      routes.push({
        name: 'OrderDetails',
        path: '/my-account/:pageName/:id?',
        component: resolve(__dirname, 'pages/MyAccount.vue')
      });

      // Delete OOB product route
      routes.splice(
        routes.findIndex(route => route.path === '/Product'),
        1
      );

      routes.push({
        path: '*',
        redirect: '/'
      });

      // Re-register the product route with different path
      routes.push({
        name: 'Product',
        path: '/products/:slug/',
        component: resolve(__dirname, '_theme/pages/Product.vue'),
        chunkName: '_theme/pages/Product'
      });
      // Customize route for category page
      routes.push({
        name: 'category',
        path: '/t/:slug/',
        component: resolve(__dirname, '_theme/pages/Category.vue'),
      },
      {
        name: 'subcategory',
        path: '/t/:parentSlug/:slug/',
        component: resolve(__dirname, '_theme/pages/Category.vue'),
      },
      {
        name: 'category',
        path: '/t/:slug/',
        component: resolve(__dirname, '_theme/pages/Category.vue'),
      },
      {
        name: 'subcategory',
        path: '/t/:parentSlug/:slug/',
        component: resolve(__dirname, '_theme/pages/Category.vue'),
      },
      {
        path: '/c/:slug/',
        component: resolve(__dirname, '_theme/pages/Category.vue'),
        beforeEnter(to, from, next) {
          next(`/t/${to.params.slug}`);
        }
      },
      {
        path: '/c/:parentSlug/:slug/',
        component: resolve(__dirname, '_theme/pages/Category.vue'),
        beforeEnter(to, from, next) {
          next(`/t/${to.params.parentSlug}/${to.params.slug}`);
        }
      },
      )
    }
  },
  publicRuntimeConfig: {
    theme
  },
};
