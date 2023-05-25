<template>
  <div>
    <!-- <SfFooter
      v-if="!menu.isDisabled"
      :column="parseInt(menuSize)"
      multiple
      class="footer"
    >
      <SfFooterColumn
        v-for="(column, i) in menu && foot_menus.items"
        :key="i"
        :title="column.name"
      >
        <SfList>
          <SfListItem v-for="(footerItem, j) in column.items" :key="j">
            <SfMenuItem
              :label="footerItem.name"
              :link="localePath(footerItem.link)"
            />
          </SfListItem>
        </SfList>
      </SfFooterColumn>
    </SfFooter> -->
    <SfFooter :column="1" multiple class="footer">
      <SfFooterColumn>
        <SfList>
          <SfListItem
            v-for="item in $t('components.app_footer.foot_menus.items')"
            :key="item.label"
          >
            <SfMenuItem :label="item.label" :link="item.link" />
          </SfListItem>
        </SfList>
      </SfFooterColumn>

      <!-- <SfFooterColumn>
        <SfList>
          <SfListItem
            v-for="item in $t('components.app_footer.departments.items')"
            :key="item.label"
          >
            <SfMenuItem :label="item.label" :link="item.link" />
          </SfListItem>
        </SfList>
      </SfFooterColumn> -->

      <!-- <SfFooterColumn>
        <SfList>
          <SfListItem
            v-for="item in $t('components.app_footer.help.items')"
            :key="item.label"
          >
            <SfMenuItem :label="item.label" :link="item.link" />
          </SfListItem>
        </SfList>
      </SfFooterColumn> -->

      <!-- <SfFooterColumn>
        <SfList>
          <SfListItem
            v-for="item in $t('components.app_footer.legal.items')"
            :key="item.label"
          >
            <SfMenuItem :label="item.label" :link="item.link" />
          </SfListItem>
        </SfList>
      </SfFooterColumn> -->

      <!--<SfFooterColumn :title="$t('components.app_footer.payment_and_delivery.title')">
        <SfList>
          <SfListItem
            v-for="item in $t('components.app_footer.payment_and_delivery.items')"
            :key="item"
          >
            <SfMenuItem
              :label="item"
            />
          </SfListItem>
        </SfList>
      </SfFooterColumn>-->
      <!-- <SfFooterColumn :title="$t('components.app_footer.social.title')">
        <div class="footer__socials">
          <SfImage
            class="footer__social-image"
            v-for="item in $t('components.app_footer.social.items')"
            :key="item"
            :src="'/icons/' + item + '.svg'"
            :alt="item"
            width="32"
            height="32"
          />
        </div>
      </SfFooterColumn> -->
    </SfFooter>
    <div class="footer-copy-right">
      <p>© Snowgum - Inspire Apparel Pty Ltd. All rights reserved.</p>
    </div>
  </div>
</template>

<script>
import { SfList, SfImage, SfMenuItem } from '@storefront-ui/vue';
import SfFooter from '~/components/SfFooter';
import { onMounted, ref } from '@nuxtjs/composition-api';
import { useMenus } from '@vue-storefront/spree';
import { onSSR } from '@vue-storefront/core';

export default {
  components: {
    SfFooter,
    SfList,
    SfImage,
    SfMenuItem,
  },
  data() {
    return {
      isMobile: false,
      desktopMin: 1024,
    };
  },
  setup(props, context) {
    const { menu, loadMenu } = useMenus('footer');
    const menuSize = ref({});
    const { locale } = context.root.$i18n;

    onMounted(() => (menuSize.value = menu.value?.items?.length || 0));

    onSSR(async () => {
      await loadMenu({
        menuType: 'footer',
        menuName: 'Footer menu',
        locale: locale,
      });
    });

    return {
      menu,
      menuSize,
    };
  },
};
</script>

<style lang="scss">
.footer {
  margin-bottom: 3.75rem;
  @include for-desktop {
    margin-bottom: 0;
  }
  &__socials {
    display: flex;
    justify-content: flex-start;
    padding: var(--spacer-xs) 0;
    margin: 0 auto;
  }
  &__social-image {
    margin: 0 var(--spacer-xs) 0 0;
    width: 32px;
    height: 32px;
    @include for-desktop {
      margin: 0 var(--spacer-2xs) 0 0;
    }
  }
}
body {
  .sf-footer {
    background: #3f3f3f;
    border-top: none !important;
    padding-top: 10px;
    padding-left: 0;
    padding-right: 0;
    @include for-desktop {
      border-top: var(--spacer-xs) solid var(--c-primary);
      padding-bottom: 0;
      margin-top: var(--spacer-2xl);
    }
    &__container {
      margin: var(--spacer-sm);
      @include for-desktop {
        max-width: 100%;
        margin: 0 auto;
        padding: 0 150px;
      }
    }
  }
  .sf-footer-column {
    background: transparent;
    margin: 0 0 var(--spacer-xs) 0;
    .sf-list {
      display: flex;
      align-items: center;
      justify-content: space-between;
      &__item {
        margin: var(--spacer-xs) 0;
        .sf-menu-item {
          display: inline-block;
        }
        .nuxt-link-exact-active {
          .sf-menu-item__label {
            color: #f0652b;
          }
        }
      }
    }
  }
  .sf-footer-column__title {
    background: transparent;
    display: none;
  }
}

@media (max-width: 1199px) {
  body {
    .sf-footer {
      &__container {
        padding: 0 120px;
      }
    }
    .sf-footer-column {
      .sf-list {
        .sf-menu-item {
          font-size: 14px;
        }
      }
    }
  }
}
@media (max-width: 1023px) {
  .sf-footer {
    padding: 10px 0;
    margin-bottom: 0;
  }
  body {
    .sf-footer__container {
      padding: 0 50px;
    }
    .sf-footer-column__title {
      padding: 12px 0;
      display: flex;
    }
    .sf-footer-column__content {
      .sf-list__item {
        margin: 0 0 12px 0;
      }
    }
    .sf-footer-column {
      .sf-list {
        justify-content: flex-start;
        flex-wrap: wrap;
      }
      .sf-list__item {
        width: 25%;
        .sf-menu-item {
          display: flex;
          .sf-icon {
            display: none;
            svg {
              color: #fff;
              --icon-color: #fff;
            }
          }
        }
      }
    }
  }
}
@media (max-width: 767px) {
  body {
    .sf-footer-column__title {
      font-size: 14px;
    }
    .sf-footer-column {
      margin: 0;
      .sf-list__item {
        width: 33.33%;
        margin: 0;
      }
    }
  }
}
@media (max-width: 575px) {
  body {
    .sf-footer__container {
      padding: 0;
    }
    .sf-footer-column {
      .sf-list__item {
        width: 50%;
      }
    }
  }
}
</style>
